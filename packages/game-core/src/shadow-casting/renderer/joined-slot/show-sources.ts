/* @layer bridge-wasm @kind logic */
import type { JoinedSlot, JoinedSources } from './joined-slot.type';

const showSources = (gl: WebGL2RenderingContext, slot: JoinedSlot, sources: JoinedSources): void => {
  const { surface, plan, marksAndLand, tint, marks, glass, added } = sources;
  for (const [layer, filter] of [[surface, gl.NEAREST], [plan, gl.LINEAR], [marksAndLand, gl.NEAREST], [tint, gl.LINEAR], [marks, gl.NEAREST], [glass, gl.LINEAR], [added, gl.NEAREST]] as const) {
    if (!layer) continue;
    gl.bindTexture(gl.TEXTURE_2D, layer.texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, layer === glass ? gl.LINEAR_MIPMAP_LINEAR : filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  }
  slot.sources = sources;
  slot.textures = {
    ...slot.textures, surface: surface.texture, plan: plan.texture, marksAndLand: marksAndLand.texture, tint: tint.texture,
    ...(marks ? { marks: marks.texture } : {}), ...(glass ? { glass: glass.texture } : {}), ...(added ? { added: added.texture } : {}),
  };
};

export { showSources };
