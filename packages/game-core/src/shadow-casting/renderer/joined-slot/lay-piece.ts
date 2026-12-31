/* @layer bridge-wasm @kind logic */
import type { ScenePiece } from '../../height-scene';
import { rectMoved, rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { JoinedSources } from './joined-slot.type';
import { liftedPart } from './lifted-part';
import { sideStrips } from './side-strips';

const layPiece = (gl: WebGL2RenderingContext, sources: JoinedSources, piece: ScenePiece, part: Rect): void => {
  const { left, top, scene } = piece, { surface, plan, marks, land, tint } = scene;
  const cut = rectShared(part, { left, top, right: left + scene.width, bottom: top + scene.height });
  if (!cut) return;
  const put = (texture: WebGLTexture, type: number, data: ArrayBufferView, box: Rect, down = 0): void => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, box.left, box.top + down, box.right - box.left, box.bottom - box.top, gl.RGBA, type, data);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, scene.width);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, cut.left - left);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, cut.top - top);
  put(sources.surface.texture, gl.FLOAT, surface, cut);
  put(sources.plan.texture, gl.FLOAT, plan, cut);
  put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, marks, cut);
  if (land) put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, new Uint8Array(land.buffer), cut, sources.surface.height);
  if (tint) put(sources.tint.texture, gl.UNSIGNED_BYTE, tint, cut);
  for (const name of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(name, 0);
  for (const strip of sideStrips(piece, rectMoved(cut, -left, -top))) {
    const lifted = liftedPart(piece, strip), box = rectMoved(strip, left, top);
    put(sources.surface.texture, gl.FLOAT, lifted.surface, box);
    put(sources.plan.texture, gl.FLOAT, lifted.plan, box);
  }
};

export { layPiece };
