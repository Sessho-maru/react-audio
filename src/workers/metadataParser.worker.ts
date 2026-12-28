import { parseBlob, type IAudioMetadata } from 'music-metadata';

export type ParseRequest = {
  requestId: number;
  files: File[];
};

export type ParseResponse =
  | { requestId: number; ok: true; metadataList: IAudioMetadata[] }
  | { requestId: number; ok: false; message: string };

self.onmessage = async (event: MessageEvent<ParseRequest>) => {
  const { requestId, files } = event.data;

  try {
    const metadataList = await Promise.all(files.map((file) => parseBlob(file)));
    self.postMessage({ requestId, ok: true, metadataList } satisfies ParseResponse);
  } catch (error) {
    self.postMessage({
      requestId,
      ok: false,
      message: error instanceof Error ? error.message : String(error),
    } satisfies ParseResponse);
  }
};
