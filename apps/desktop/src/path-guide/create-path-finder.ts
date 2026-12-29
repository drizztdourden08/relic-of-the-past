/* @layer renderer-lib @kind logic */
import PathWorker from './path-worker?worker';
import type { PathFinder, PathReply, PathReplySlip } from './path-guide.type';

const UNKNOWN: PathReply = { kind: 'unknown' };

const createPathFinder = (): PathFinder => {
  let worker: Worker | null = null;
  let count = 0;
  const waiting = new Map<number, (reply: PathReply) => void>();

  const answer = ({ id, reply }: PathReplySlip): void => {
    waiting.get(id)?.(reply);
    waiting.delete(id);
  };

  const giveUp = (): void => {
    waiting.forEach((resolve) => resolve(UNKNOWN));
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
