/* @layer bridge-wasm @kind logic */
import { createWorkerMaker } from '../../worker-maker';
import { makeWoods } from './make-woods';
import type { WoodsMade, WoodsOrder } from './woods.type';

const askWoods = createWorkerMaker<WoodsOrder, WoodsMade>({
  open: () => new Worker(new URL('./woods-worker.ts', import.meta.url), { type: 'module' }),
  make: makeWoods,
});

export { askWoods };
