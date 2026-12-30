/* @layer bridge-wasm @kind logic */
import type { Box, Layer } from '../../shadow-casting/gl-passes';
import { destroyFBO } from '../../webgl/gl-helpers';
import { hasFalls } from '../water-ground';
import type { WaterGround } from '../water-ground';
import { nearestLayer } from './nearest-layer';
import type { FieldPasses } from './water-field.type';

const fallsOf = (gl: WebGL2RenderingContext, passes: FieldPasses, ground: WaterGround, classes: Layer): Layer => {
  if (!hasFalls(ground)) return nearestLayer(gl, 1, 1);
  const { width, height } = classes, box: Box = [0, 0, width, height];
  const runs = nearestLayer(gl, width, height), falls = nearestLayer(gl, width, height);
  passes.falls.run({ target: runs, box, textures: { u_from: classes.texture }, floats: { u_isRoom: ground.isRoom ? 1 : 0 } });
  passes.pools.run({ target: falls, box, textures: { u_from: runs.texture } });
  if (runs.framebuffer) destroyFBO(gl, { framebuffer: runs.framebuffer, texture: runs.texture });
  return falls;
};

export { fallsOf };
