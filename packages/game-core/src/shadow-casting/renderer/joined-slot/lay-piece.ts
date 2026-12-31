/* @layer bridge-wasm @kind logic */
import type { ScenePiece } from '../../height-scene';
import { rectMoved, rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { JoinedSources } from './joined-slot.type';
import { liftedPart } from './lifted-part';

const layPiece = (gl: WebGL2RenderingContext, sources: JoinedSources, piece: ScenePiece, part: Rect): void => {
  const { left, top, scene } = piece;
  const cut = rectShared(part, { left, top, right: left + scene.width, bottom: top + scene.height });
  if (!cut) return;
  const width = cut.right - cut.left, height = cut.bottom - cut.top, { marks, land, tint } = scene;
  const { surface, plan } = liftedPart(piece, rectMoved(cut, -left, -top));
  const put = (texture: WebGLTexture, type: number, data: ArrayBufferView, down = 0): void => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, cut.left, cut.top + down, width, height, gl.RGBA, type, data);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  put(sources.surface.texture, gl.FLOAT, surface);
  put(sources.plan.texture, gl.FLOAT, plan);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, scene.width);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, cut.left - left);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, cut.top - top);
  put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, marks);
  if (land) put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, new Uint8Array(land.buffer), sources.surface.height);
  if (tint) put(sources.tint.texture, gl.UNSIGNED_BYTE, tint);
  for (const name of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(name, 0);
};

export { layPiece };
