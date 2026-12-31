/* @layer bridge-wasm @kind logic */
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import { landMoves } from './land-moves';
import { makeSeasonLand } from './make-season-land';
import type { SeasonLand, SeasonOrder } from './season-land.type';

const now: { project: WorkerSlip<SeasonOrder>['project'] } = { project: null };

addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<WorkerSlip<SeasonOrder>>) => {
  now.project = project ?? now.project;
  const built = now.project && makeSeasonLand({ ...order, project: now.project }), answer: WorkerAnswer<SeasonLand> = { id, built };
  postMessage(answer, { transfer: built ? landMoves(built) : [] });
});
