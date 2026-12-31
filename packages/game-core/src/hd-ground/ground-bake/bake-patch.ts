/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CellBox, GroundKinds } from '../ground-kinds';
import { SURFACE_BYTES } from '../ground-surfaces';
import { REACH_PX } from './ground-bake.constants';
import type { BakeWork } from './ground-bake.type';
import { clearBox } from './clear-box';
import { rulesFor } from './rules-for';
import { runRule } from './run-rule';

const upload = (gl: WebGL2RenderingContext, texture: WebGLTexture, data: Uint8Array, { width, box, parts = 1 }: { width: number; box: CellBox; parts?: number }): void => {
  const left = box.left * TILE_PX, top = box.top * TILE_PX;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, width);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, left, top, box.right * TILE_PX - left, box.bottom * TILE_PX - top, parts === 1 ? gl.RED_INTEGER : gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, data.subarray((top * width + left) * parts));
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
};

const bakePatch = (work: BakeWork, ground: GroundKinds, box: CellBox): void => {
  const { gl, bake } = work;
  upload(gl, bake.kinds, ground.kinds, { width: ground.width, box });
  upload(gl, bake.entries, ground.entries, { width: ground.width, box });
  if (bake.wallInks !== bake.entries) upload(gl, bake.wallInks, ground.wallInks, { width: ground.width, box });
  upload(gl, bake.clean, ground.clean, { width: ground.width, box });
  upload(gl, bake.surface, ground.surface.bytes, { width: ground.width, box, parts: SURFACE_BYTES });
  const left = Math.max(0, box.left * TILE_PX - REACH_PX), top = Math.max(0, box.top * TILE_PX - REACH_PX);
  const right = Math.min(ground.width, box.right * TILE_PX + REACH_PX), bottom = Math.min(ground.height, box.bottom * TILE_PX + REACH_PX);
  clearBox(gl, bake, [left, top, right - left, bottom - top]);
  for (const rule of rulesFor(bake)) runRule(work, rule, [left, top, right - left, bottom - top]);
};

export { bakePatch };
