/* @layer bridge-wasm @kind logic */
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import { makeWoods } from './make-woods';
import type { WoodsMade, WoodsOrder } from './woods.type';

addEventListener('message', ({ data: { id, ...order } }: MessageEvent<WorkerSlip<WoodsOrder>>) => {
  const { look, standing } = makeWoods({ ...order, project: null }), arrays = [look?.ground, look?.colors, standing?.rise, standing?.colors, standing?.shelter.cells];
  const answer: WorkerAnswer<WoodsMade> = { id, built: { look, standing } };
  postMessage(answer, { transfer: arrays.flatMap((array) => (array ? [array.buffer] : [])) });
});
