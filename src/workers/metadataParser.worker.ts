import { parseBlob, type IAudioMetadata, type IPicture } from 'music-metadata';

const BATCH_SIZE = 100;
const THUMBNAIL_SIZE = 500;

export type ParsedTrack = {
  metadata: IAudioMetadata;
  thumbnail: Blob | null;
};

export type WorkerRequest =
  | { type: 'parse'; requestId: number; files: File[] }
  | { type: 'cancel'; requestIds: number[] };

export type WorkerResponse =
  | { type: 'batch'; requestId: number; startIndex: number; parsedList: (ParsedTrack | null)[] }
  | { type: 'done'; requestId: number }
  | { type: 'error'; requestId: number; message: string };

const cancelled = new Set<number>();

const createThumbnail = async (picture: IPicture): Promise<Blob | null> => {
  let bitmap: ImageBitmap | undefined;

  try {
    bitmap = await createImageBitmap(new Blob([picture.data as Uint8Array<ArrayBuffer>], { type: picture.format }));

    const side = Math.min(bitmap.width, bitmap.height);
    const size = Math.min(side, THUMBNAIL_SIZE);
    const canvas = new OffscreenCanvas(size, size);
    const context = canvas.getContext('2d');

    if (!context) {
      return null;
    }

    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);

    return await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.85 });
  } catch {
    return null;
  } finally {
    bitmap?.close();
  }
};

const parse = async (requestId: number, files: File[]) => {
  for (let startIndex = 0; startIndex < files.length; startIndex += BATCH_SIZE) {
    if (cancelled.has(requestId)) {
      cancelled.delete(requestId);
      return;
    }

    const batch = files.slice(startIndex, startIndex + BATCH_SIZE);
    const results = await Promise.allSettled(batch.map((file) => parseBlob(file)));
    const parsedList: (ParsedTrack | null)[] = [];

    for (const result of results) {
      if (result.status === 'rejected') {
        parsedList.push(null);
        continue;
      }

      const metadata = result.value;
      const picture = metadata.common.picture?.[0];
      const thumbnail = picture ? await createThumbnail(picture) : null;

      delete metadata.common.picture;
      metadata.native = {};

      parsedList.push({ metadata, thumbnail });
    }

    self.postMessage({ type: 'batch', requestId, startIndex, parsedList } satisfies WorkerResponse);
  }

  self.postMessage({ type: 'done', requestId } satisfies WorkerResponse);
};

let queue = Promise.resolve();

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const request = event.data;

  if (request.type === 'cancel') {
    request.requestIds.forEach((id) => cancelled.add(id));
    return;
  }

  const { requestId, files } = request;

  queue = queue.then(async () => {
    try {
      await parse(requestId, files);
    } catch (error) {
      self.postMessage({
        type: 'error',
        requestId,
        message: error instanceof Error ? error.message : String(error),
      } satisfies WorkerResponse);
    }
  });
};
