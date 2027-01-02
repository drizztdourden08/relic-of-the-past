/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { SnowLand } from '../snow-land';
import { ONE_PIXEL } from './snow-paint.constants';
import type { LandTextures, SnowGl } from './snow-paint.type';

const landTextures = ({ gl, lands }: SnowGl, land: SnowLand): LandTextures => {
  const known = lands.get(land);
  if (known) return known;
  const { width, height } = land.isBare ? ONE_PIXEL : land, hold = createTexture(gl, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, land.hold);
  const look = createTexture(gl, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, land.look);
  const made = { hold, look };
  lands.set(land, made);
  return made;
};

export { landTextures };
