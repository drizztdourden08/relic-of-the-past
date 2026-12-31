/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE } from './snow-land.constants';
import { valueAt } from './value-at';

const riseAt = ({ surface }: LightScene, cell: number): number => valueAt(surface, cell * SURFACE.channels);

export { riseAt };
