/* @layer bridge-wasm @kind logic */
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import type { SeasonOrder } from './season-land.type';

const answerSeasonOrders = <Made>(make: (order: SeasonOrder) => Made | null, moves: (made: Made) => Transferable[]): void => {
  const now: { project: WorkerSlip<SeasonOrder>['project'] } = { project: null };
  addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<WorkerSlip<SeasonOrder>>) => {
    now.project = project ?? now.project;
    const built = now.project && make({ ...order, project: now.project }), answer: WorkerAnswer<Made> = { id, built };
    postMessage(answer, { transfer: built ? moves(built) : [] });
  });
};

export { answerSeasonOrders };
