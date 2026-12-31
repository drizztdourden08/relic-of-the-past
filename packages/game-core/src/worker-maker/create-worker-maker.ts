/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../shadow-casting-types';
import { TRIES_AGAIN } from './worker-maker.constants';
import type { ProjectOrder, WorkerAnswer, WorkerMakerParts, WorkerSlip } from './worker-maker.type';

const createWorkerMaker = <Order extends ProjectOrder, Made>({ open, make }: WorkerMakerParts<Order, Made>): ((order: Order) => Promise<Made | null>) => {
  const now: { worker: Worker | null; failures: number; sent: ShadowCastingProject | null; count: number } = { worker: null, failures: 0, sent: null, count: 0 };
  const waiting = new Map<number, { order: Order; resolve: (built: Made | null) => void }>();

  const send = (id: number, order: Order): void => {
    now.worker ??= start();
    const slip: WorkerSlip<Order> = { ...order, id, project: order.project === now.sent ? null : order.project };
    now.sent = order.project;
    now.worker.postMessage(slip);
  };

  const failed = (): void => {
    const left = [...waiting];
    now.worker?.terminate();
    now.worker = null;
    now.sent = null;
    now.failures += 1;
    if (now.failures <= TRIES_AGAIN) {
      for (const [id, { order }] of left) send(id, order);
      return;
    }
    waiting.clear();
    for (const [, { order, resolve }] of left) resolve(make(order));
  };

  const start = (): Worker => {
    const worker = open();
    worker.addEventListener('message', ({ data: { id, built } }: MessageEvent<WorkerAnswer<Made>>) => {
      waiting.get(id)?.resolve(built);
      waiting.delete(id);
    });
    worker.addEventListener('error', () => { if (worker === now.worker) failed(); });
    return worker;
  };

  return (order) => new Promise((resolve) => {
    if (now.failures > TRIES_AGAIN) {
      resolve(make(order));
      return;
    }
    now.count += 1;
    waiting.set(now.count, { order, resolve });
    send(now.count, order);
  });
};

export { createWorkerMaker };
