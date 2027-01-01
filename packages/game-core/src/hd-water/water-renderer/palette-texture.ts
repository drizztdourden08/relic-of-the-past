/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK, CHANNEL_SCALE } from '../../shadow-casting/area-tiles/area-tiles.constants';

const paletteTexture = (gl: WebGL2RenderingContext, palette: Uint16Array, texture: WebGLTexture): void => {
  const colors = new Uint8Array(palette.length * 4);
  for (let at = 0; at < palette.length; at += 1) {
    const color = palette[at] ?? 0, offset = at * 4;
    colors[offset] = Math.round((color & CHANNEL_MASK) * CHANNEL_SCALE);
    colors[offset + 1] = Math.round(((color >> 5) & CHANNEL_MASK) * CHANNEL_SCALE);
    colors[offset + 2] = Math.round(((color >> 10) & CHANNEL_MASK) * CHANNEL_SCALE);
    colors[offset + 3] = 255;
  }
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, palette.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, colors);
};

export { paletteTexture };
