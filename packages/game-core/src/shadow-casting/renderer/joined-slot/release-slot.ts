/* @layer bridge-wasm @kind logic */
import { sourceLayers } from './source-layers';
import { dropSpares } from './drop-spares';
import type { JoinedSlot } from './joined-slot.type';

const releaseSlot = (gl: WebGL2RenderingContext, slot: JoinedSlot): void => {
  dropSpares(gl, slot);
  for (const layer of [...(slot.sources ? sourceLayers(slot.sources) : []), ...Object.values(slot.layers)]) {
    if (!layer) continue;
    gl.deleteFramebuffer(layer.framebuffer);
    gl.deleteTexture(layer.texture);
  }
  for (const texture of [...Object.values(slot.textures), ...slot.panes.values()]) gl.deleteTexture(texture);
};

export { releaseSlot };
