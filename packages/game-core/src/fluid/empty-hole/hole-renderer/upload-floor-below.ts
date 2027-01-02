/* @layer bridge-wasm @kind logic */
import { ROOM_PIXELS } from '../hole-mask';
import type { FloorBelow, HoleGl } from './hole-renderer.type';

const uploadFloorBelow = ({ gl, textures }: HoleGl, { pixels }: FloorBelow): void => {
  const colors = pixels.slice();
  for (let at = 0; at < pixels.length; at += 4) {
    colors[at] = pixels[at + 2] ?? 0;
    colors[at + 2] = pixels[at] ?? 0;
    colors[at + 3] = 255;
  }
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, textures.below);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, ROOM_PIXELS, ROOM_PIXELS, 0, gl.RGBA, gl.UNSIGNED_BYTE, colors);
};

export { uploadFloorBelow };
