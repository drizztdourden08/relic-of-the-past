/* @layer bridge-wasm @kind logic */
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import type { GroundOrder, GroundSlip } from './live-ground.type';
import { makeGround } from './make-ground';

addEventListener('message', ({ data: { id, ...order } }: MessageEvent<WorkerSlip<GroundOrder>>) => {
  const { surface, ...ground } = makeGround({ ...order, project: null });
  const arrays = new Set([ground.kinds, ground.entries, ground.clean, ground.wallInks, surface.bytes].map(({ buffer }) => buffer));
  const answer: WorkerAnswer<GroundSlip> = { id, built: { ...ground, surface: { ...surface, pairs: surface.pairs.list } } };
  postMessage(answer, { transfer: [...arrays] });
});
