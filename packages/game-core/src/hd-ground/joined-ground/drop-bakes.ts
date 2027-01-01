/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import { dropBake } from '../ground-bake';
import type { JoinedState } from './create-joined-bake.type';

const dropBakes = (gl: WebGL2RenderingContext, now: JoinedState, keepsFirst: boolean): void => {
  if (now.other) dropBake(gl, now.other);
  Object.assign(now, { other: null, ahead: null });
  if (keepsFirst) return;
  if (now.staging) {
    for (const { framebuffer, texture } of Object.values(now.staging)) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
    delete now.staging;
  }
  if (now.bake) dropBake(gl, now.bake);
  Object.assign(now, { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false });
};

export { dropBakes };
