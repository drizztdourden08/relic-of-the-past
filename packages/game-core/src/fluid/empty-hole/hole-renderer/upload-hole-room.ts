/* @layer bridge-wasm @kind logic */
import { ROOM_PIXELS, WALL_SIDE } from '../hole-mask';
import type { HoleRoom } from '../hole-mask';
import type { HoleGl } from './hole-renderer.type';

const uploadHoleRoom = ({ gl, textures }: HoleGl, { far, wall }: HoleRoom): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, textures.far);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, ROOM_PIXELS, ROOM_PIXELS, 0, gl.RG, gl.UNSIGNED_BYTE, far);
  gl.bindTexture(gl.TEXTURE_2D, textures.wall);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8UI, WALL_SIDE, WALL_SIDE, 0, gl.RED_INTEGER, gl.UNSIGNED_BYTE, wall);
};

export { uploadHoleRoom };
