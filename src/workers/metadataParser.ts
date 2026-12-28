import type { IAudioMetadata } from 'music-metadata';
import type { ParseRequest, ParseResponse } from './metadataParser.worker';

type Pending = {
  resolve: (metadataList: IAudioMetadata[]) => void;
  reject: (error: Error) => void;
};

let worker: Worker | null = null;
let nextRequestId = 0;
const pending = new Map<number, Pending>();

const getWorker = () => {
  if (worker) {
    return worker;
  }

  worker = new Worker(new URL('./metadataParser.worker.ts', import.meta.url), { type: 'module' });

  worker.onmessage = (event: MessageEvent<ParseResponse>) => {
    const response = event.data;
    const request = pending.get(response.requestId);

    if (!request) {
      return;
    }

    pending.delete(response.requestId);

    if (response.ok) {
      request.resolve(response.metadataList);
    } else {
      request.reject(new Error(response.message));
    }
  };

  const rejectAll = (message: string) => {
    pending.forEach((request) => request.reject(new Error(message)));
    pending.clear();
  };

  worker.onerror = (event) => {
    rejectAll(`worker error: ${event.message}`);
  };

  worker.onmessageerror = () => {
    rejectAll('worker message could not be deserialized');
  };

  return worker;
};

export const parseFilesInWorker = (files: File[]) =>
  new Promise<IAudioMetadata[]>((resolve, reject) => {
    const requestId = nextRequestId++;
    pending.set(requestId, { resolve, reject });
    getWorker().postMessage({ requestId, files } satisfies ParseRequest);
  });
