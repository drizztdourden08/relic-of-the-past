/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK, CHANNEL_SCALE } from '../../shadow-casting/area-tiles/area-tiles.constants';

const paletteTexture = (gl: WebGL2RenderingContext, palette: Uint16Array, texture: WebGLTexture): void => {
  const colors = new Uint8Array(palette.length * 4);
  for (const [at, color] of palette.entries()) {
    colors.set([color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK, CHANNEL_MASK].map((part) => Math.round(part * CHANNEL_SCALE)), at * 4);
  }
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, palette.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, colors);
};

export { paletteTexture };
