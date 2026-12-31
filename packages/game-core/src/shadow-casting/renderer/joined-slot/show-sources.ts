/* @layer bridge-wasm @kind logic */
import type { JoinedSlot, JoinedSources } from './joined-slot.type';

const showSources = (gl: WebGL2RenderingContext, slot: JoinedSlot, sources: JoinedSources): void => {
  const { surface, plan, marksAndLand, tint } = sources;
  for (const [{ texture }, filter] of [[surface, gl.NEAREST], [plan, gl.LINEAR], [marksAndLand, gl.NEAREST], [tint, gl.LINEAR]] as const) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  }
  slot.sources = sources;
  slot.textures = { ...slot.textures, surface: surface.texture, plan: plan.texture, marksAndLand: marksAndLand.texture, tint: tint.texture };
};

export { showSources };
