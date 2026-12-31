/* @layer bridge-wasm @kind logic */
import { CHANNEL_SCALE } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { TONE_ROWS, TONES_ACROSS } from '../ground-bake';
import type { FiveBitColor } from './ground-renderer.type';

const tonesTexture = (gl: WebGL2RenderingContext, tones: readonly FiveBitColor[], texture: WebGLTexture): void => {
  const colors = new Uint8Array(TONES_ACROSS * TONE_ROWS * 4);
  for (const [at, tone] of tones.entries()) colors.set([...tone.map((part) => Math.min(255, Math.round(part * CHANNEL_SCALE))), 255], at * 4);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TONES_ACROSS, TONE_ROWS, 0, gl.RGBA, gl.UNSIGNED_BYTE, colors);
};

export { tonesTexture };
