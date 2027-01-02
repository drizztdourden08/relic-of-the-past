/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundBake, GroundPlace } from '../ground-bake';
import { SURFACE_BYTES } from '../ground-surfaces';

const partUploads = (gl: WebGL2RenderingContext, bake: GroundBake, { ground, home }: Pick<GroundPlace, 'ground' | 'home'>, { window, bounds = { left: 0, top: 0, right: bake.width, bottom: bake.height } }: { window: Rect; bounds?: Rect }): (() => void)[] => {
  const left = home[0] - window.left, top = home[1] - window.top, { width, kinds, entries, clean, wallInks, surface } = ground;
  const cut = rectShared(bounds, { left, top, right: left + width, bottom: top + ground.height });
  if (!cut) return [];
  const from = (cut.top - top) * width + cut.left - left;
  return ([[bake.kinds, kinds, 1], [bake.entries, entries, 1], [bake.clean, clean, 1], [bake.wallInks, wallInks, 1], [bake.surface, surface.bytes, SURFACE_BYTES]] as const).map(([texture, data, parts]) => () => {
    gl.activeTexture(gl.TEXTURE0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, width);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, cut.left, cut.top, cut.right - cut.left, cut.bottom - cut.top, parts === 1 ? gl.RED_INTEGER : gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, data.subarray(from * parts));
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
  });
};

export { partUploads };
