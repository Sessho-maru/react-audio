import type { ParsedTrack, WorkerRequest, WorkerResponse } from './metadataParser.worker';

export type OnBatch = (startIndex: number, parsedList: (ParsedTrack | null)[]) => void;

type Pending = {
  onBatch: OnBatch;
  resolve: () => void;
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

  worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
    const response = event.data;
    const request = pending.get(response.requestId);

    if (!request) {
      return;
    }

    switch (response.type) {
      case 'batch':
        request.onBatch(response.startIndex, response.parsedList);
        break;
      case 'done':
        pending.delete(response.requestId);
        request.resolve();
        break;
      case 'error':
        pending.delete(response.requestId);
        request.reject(new Error(response.message));
        break;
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

export const parseFilesInWorker = (files: File[], onBatch: OnBatch) =>
  new Promise<void>((resolve, reject) => {
    const requestId = nextRequestId++;
    pending.set(requestId, { onBatch, resolve, reject });
    getWorker().postMessage({ type: 'parse', requestId, files } satisfies WorkerRequest);
  });

export const cancelParsing = () => {
  if (!worker || pending.size === 0) {
    return;
  }

  worker.postMessage({ type: 'cancel', requestIds: [...pending.keys()] } satisfies WorkerRequest);
  pending.forEach((request) => request.resolve());
  pending.clear();
};
