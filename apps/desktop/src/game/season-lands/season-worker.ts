/* @layer renderer-lib @kind logic */
import { landMoves, makeSeasonLand } from '@rotp/game-core/season-land';
import type { SeasonLand, SeasonOrder } from '@rotp/game-core/season-land';
import type { WorkerAnswer, WorkerSlip } from '../worker-maker';

const now: { project: WorkerSlip<SeasonOrder>['project'] } = { project: null };

addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<WorkerSlip<SeasonOrder>>) => {
  now.project = project ?? now.project;
  const built = now.project && makeSeasonLand({ ...order, project: now.project }), answer: WorkerAnswer<SeasonLand> = { id, built };
  postMessage(answer, { transfer: built ? landMoves(built) : [] });
});
