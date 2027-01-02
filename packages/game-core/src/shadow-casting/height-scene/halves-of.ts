/* @layer bridge-wasm @kind logic */
import { halfOf } from './half-of';
import type { LightScene, SceneHalves } from './height-scene.type';

const halvesOf = ({ surface, plan }: Pick<LightScene, 'surface' | 'plan'>): SceneHalves | null =>
  (typeof Float16Array === 'undefined' ? null : { surface: halfOf(surface), plan: halfOf(plan) });

export { halvesOf };
