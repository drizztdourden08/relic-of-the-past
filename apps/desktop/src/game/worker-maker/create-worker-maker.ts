/* @layer renderer-lib @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';
import type { ProjectOrder, WorkerAnswer, WorkerMakerParts, WorkerSlip } from './worker-maker.type';

const createWorkerMaker = <Order extends ProjectOrder, Made>({ open, make }: WorkerMakerParts<Order, Made>): ((order: Order) => Promise<Made | null>) => {
  const now: { worker: Worker | null; isBroken: boolean; sent: ShadowCastingProject | null; count: number } = { worker: null, isBroken: false, sent: null, count: 0 };
  const waiting = new Map<number, { order: Order; resolve: (built: Made | null) => void }>();

  const giveUp = (): void => {
    now.isBroken = true;
    now.worker?.terminate();
    now.worker = null;
    waiting.forEach(({ order, resolve }) => resolve(make(order)));
    waiting.clear();
  };

  const start = (): Worker => {
    const worker = open();
    worker.addEventListener('message', ({ data: { id, built } }: MessageEvent<WorkerAnswer<Made>>) => {
      waiting.get(id)?.resolve(built);
      waiting.delete(id);
    });
    worker.addEventListener('error', giveUp);
    return worker;
  };

  return (order) => new Promise((resolve) => {
    if (now.isBroken) {
      resolve(make(order));
      return;
    }
    now.worker ??= start();
    now.count += 1;
    waiting.set(now.count, { order, resolve });
    const slip: WorkerSlip<Order> = { ...order, id: now.count, project: order.project === now.sent ? null : order.project };
    now.sent = order.project;
    now.worker.postMessage(slip);
  });
};

export { createWorkerMaker };
