/* @layer renderer-lib @kind logic */
import { makeSeasonLand } from '@rotp/game-core/season-land';
import type { SeasonLand, SeasonLandMaker, SeasonOrder } from '@rotp/game-core/season-land';
import type { SeasonAnswer, SeasonSlip } from './season-lands.type';
import SeasonWorker from './season-worker?worker';

const askSeasonWorker = (): SeasonLandMaker => {
  const now: { worker: Worker | null; isBroken: boolean; count: number } = { worker: null, isBroken: false, count: 0 };
  const waiting = new Map<number, { order: SeasonOrder; resolve: (land: SeasonLand) => void }>();

  const giveUp = (): void => {
    now.isBroken = true;
    now.worker?.terminate();
    now.worker = null;
    waiting.forEach(({ order, resolve }) => resolve(makeSeasonLand(order)));
    waiting.clear();
  };

  const start = (): Worker => {
    const worker = new SeasonWorker();
    worker.addEventListener('message', ({ data: { id, land } }: MessageEvent<SeasonAnswer>) => {
      waiting.get(id)?.resolve(land);
      waiting.delete(id);
    });
    worker.addEventListener('error', giveUp);
    return worker;
  };

  return (order) => new Promise((resolve) => {
    if (now.isBroken) {
      resolve(makeSeasonLand(order));
      return;
    }
    now.worker ??= start();
    now.count += 1;
    waiting.set(now.count, { order, resolve });
    const slip: SeasonSlip = { ...order, id: now.count };
    now.worker.postMessage(slip);
  });
};

export { askSeasonWorker };
