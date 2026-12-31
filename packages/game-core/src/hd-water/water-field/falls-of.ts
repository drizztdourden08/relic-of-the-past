/* @layer bridge-wasm @kind logic */
import type { Box, Layer } from '../../shadow-casting/gl-passes';
import { destroyFBO } from '../../webgl/gl-helpers';
import type { WaterGround } from '../water-ground';
import { nearestLayer } from './nearest-layer';
import type { FieldPasses } from './water-field.type';

const fallsOf = (gl: WebGL2RenderingContext, passes: FieldPasses, { isRoom }: WaterGround, { classes, falls }: { classes: Layer; falls: Layer }): void => {
  const { width, height } = classes, box: Box = [0, 0, width, height], runs = nearestLayer(gl, width, height);
  passes.falls.run({ target: runs, box, textures: { u_from: classes.texture }, floats: { u_isRoom: isRoom ? 1 : 0 } });
  passes.pools.run({ target: falls, box, textures: { u_from: runs.texture } });
  if (runs.framebuffer) destroyFBO(gl, { framebuffer: runs.framebuffer, texture: runs.texture });
};

export { fallsOf };
