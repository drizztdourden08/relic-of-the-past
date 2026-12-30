/* @layer renderer-lib @kind logic */
import type { SeasonOrder } from '@rotp/game-core/season-land';
import { makeSnowLand } from '@rotp/game-core/snow-land';
import type { SnowLand } from '@rotp/game-core/snow-land';
import type { WorkerAnswer, WorkerSlip } from '../worker-maker';

const now: { project: WorkerSlip<SeasonOrder>['project'] } = { project: null };

addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<WorkerSlip<SeasonOrder>>) => {
  now.project = project ?? now.project;
  const built = now.project && makeSnowLand({ ...order, project: now.project }), answer: WorkerAnswer<SnowLand> = { id, built };
  postMessage(answer, { transfer: built ? [built.hold.buffer, built.look.buffer] : [] });
});
