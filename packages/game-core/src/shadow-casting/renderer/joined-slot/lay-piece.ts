/* @layer bridge-wasm @kind logic */
import type { ScenePiece } from '../../height-scene';
import { rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { JoinedSources } from './joined-slot.type';

const bytesOf = (land: Uint8ClampedArray | null): Uint8Array | null => land && new Uint8Array(land.buffer);

const layPiece = (gl: WebGL2RenderingContext, sources: JoinedSources, piece: ScenePiece, part: Rect): void => {
  const { left, top, scene } = piece, { surface, plan, marks, land, tint, glass, added, halves } = scene;
  const cut = rectShared(part, { left, top, right: left + scene.width, bottom: top + scene.height });
  if (!cut) return;
  const put = (texture: WebGLTexture | undefined, type: number, data: ArrayBufferView | null, down = 0): void => {
    if (!texture || !data) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, cut.left, cut.top + down, cut.right - cut.left, cut.bottom - cut.top, gl.RGBA, type, data);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, scene.width);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, cut.left - left);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, cut.top - top);
  put(sources.surface.texture, halves ? gl.HALF_FLOAT : gl.FLOAT, halves?.surface ?? surface);
  put(sources.plan.texture, halves ? gl.HALF_FLOAT : gl.FLOAT, halves?.plan ?? plan);
  if (sources.marks) {
    const nothing = glass && added ? null : new Uint8Array(marks.length);
    put(sources.marks.texture, gl.UNSIGNED_BYTE, marks);
    put(sources.glass?.texture, gl.UNSIGNED_BYTE, glass ?? nothing);
    put(sources.added?.texture, gl.UNSIGNED_BYTE, added ?? nothing);
  } else {
    put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, marks);
    put(sources.marksAndLand.texture, gl.UNSIGNED_BYTE, bytesOf(land), sources.surface.height);
    put(sources.tint.texture, gl.UNSIGNED_BYTE, tint);
  }
  for (const name of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(name, 0);
};

export { layPiece };
