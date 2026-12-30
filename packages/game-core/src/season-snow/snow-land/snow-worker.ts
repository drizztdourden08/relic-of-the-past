/* @layer bridge-wasm @kind logic */
import type { SeasonOrder } from '../../seasons/season-land/season-land.type';
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import { makeSnowLand } from './make-snow-land';
import type { SnowLand } from './snow-land.type';

const now: { project: WorkerSlip<SeasonOrder>['project'] } = { project: null };

addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<WorkerSlip<SeasonOrder>>) => {
  now.project = project ?? now.project;
  const built = now.project && makeSnowLand({ ...order, project: now.project }), answer: WorkerAnswer<SnowLand> = { id, built };
  postMessage(answer, { transfer: built ? [built.hold.buffer, built.look.buffer] : [] });
});
