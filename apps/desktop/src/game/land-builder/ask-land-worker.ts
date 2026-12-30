/* @layer renderer-lib @kind logic */
import { makeLand } from '@rotp/game-core/land-builder';
import type { BuiltLand, LandMaker, LandOrder } from '@rotp/game-core/land-builder';
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';
import type { LandAnswer, LandSlip } from './land-builder.type';
import LandWorker from './land-worker?worker';

const askLandWorker = (): LandMaker => {
  const now: { worker: Worker | null; isBroken: boolean; sent: ShadowCastingProject | null; count: number } = { worker: null, isBroken: false, sent: null, count: 0 };
  const waiting = new Map<number, { order: LandOrder; resolve: (built: BuiltLand | null) => void }>();

  const giveUp = (): void => {
    now.isBroken = true;
    now.worker?.terminate();
    now.worker = null;
    waiting.forEach(({ order, resolve }) => resolve(makeLand(order)));
    waiting.clear();
  };

  const start = (): Worker => {
    const worker = new LandWorker();
    worker.addEventListener('message', ({ data: { id, built } }: MessageEvent<LandAnswer>) => {
      waiting.get(id)?.resolve(built);
      waiting.delete(id);
    });
    worker.addEventListener('error', giveUp);
    return worker;
  };

  return (order) => new Promise((resolve) => {
    if (now.isBroken) {
      resolve(makeLand(order));
      return;
    }
    now.worker ??= start();
    now.count += 1;
    waiting.set(now.count, { order, resolve });
    const { area, project, tiles } = order;
    const slip: LandSlip = { id: now.count, area, tiles, project: project === now.sent ? null : project };
    now.sent = project;
    now.worker.postMessage(slip);
  });
};

export { askLandWorker };
