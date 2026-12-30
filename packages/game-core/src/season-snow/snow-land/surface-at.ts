/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE } from './snow-land.constants';
import { valueAt } from './value-at';

const riseAt = ({ surface }: LightScene, cell: number): number => valueAt(surface, cell * SURFACE.channels);

const leanAt = ({ surface }: LightScene, cell: number): readonly [across: number, down: number] =>
  [valueAt(surface, cell * SURFACE.channels + SURFACE.across), valueAt(surface, cell * SURFACE.channels + SURFACE.down)];

export { leanAt, riseAt };
