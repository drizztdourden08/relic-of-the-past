/* @layer renderer-lib @kind logic */
import { NO_PATH_KNOWN } from './path-guide.constants';
import type { PathFinder, PathReply, PathReplySlip } from './path-guide.type';
import PathWorker from './path-worker?worker';

const createPathFinder = (): PathFinder => {
  let worker: Worker | null = null;
  let count = 0;
  const waiting = new Map<number, (reply: PathReply) => void>();

  const answer = ({ id, reply }: PathReplySlip): void => {
    waiting.get(id)?.(reply);
    waiting.delete(id);
  };

  const giveUp = (): void => {
    waiting.forEach((resolve) => resolve(NO_PATH_KNOWN));
    waiting.clear();
    worker?.terminate();
    worker = null;
  };

  const start = (): Worker => {
    const next = new PathWorker();
    next.addEventListener('message', ({ data }: MessageEvent<PathReplySlip>) => answer(data));
    next.addEventListener('error', giveUp);
    return next;
  };
  worker = start();

  return {
    ask: (order) => new Promise((resolve) => {
      worker ??= start();
      count += 1;
      waiting.set(count, resolve);
      worker.postMessage({ ...order, id: count });
    }),
    stop: giveUp,
  };
};

export { createPathFinder };
