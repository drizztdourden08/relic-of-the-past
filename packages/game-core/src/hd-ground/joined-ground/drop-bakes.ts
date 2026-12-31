/* @layer bridge-wasm @kind logic */
import { dropBake } from '../ground-bake';
import type { JoinedState } from './create-joined-bake.type';

const dropBakes = (gl: WebGL2RenderingContext, now: JoinedState, keepsFirst: boolean): void => {
  if (now.other) dropBake(gl, now.other);
  Object.assign(now, { other: null, ahead: null });
  if (keepsFirst) return;
  if (now.bake) dropBake(gl, now.bake);
  Object.assign(now, { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false });
};

export { dropBakes };
