/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';
import type { Renderer } from './renderer-state.type';

const disposeRenderer = ({ gl, quad, dust, passes, doors, fire, blade, slots, picture, mask, plain, layers }: Renderer): void => {
  gl.deleteBuffer(quad);
  gl.deleteBuffer(dust.seeds);
  gl.deleteProgram(dust.program);
  fire?.dispose();
  blade?.dispose();
  for (const pass of [...Object.values(passes), ...doors.ground, ...doors.sky, ...doors.glow, ...doors.air]) pass?.dispose();
  for (const texture of [...slots.flatMap(({ textures }) => Object.values(textures)), picture, mask, plain]) gl.deleteTexture(texture);
  for (const layer of [layers, ...slots.map((slot) => slot.layers)].flatMap((own): (Layer | null)[] => Object.values(own))) {
    if (!layer) continue;
    gl.deleteFramebuffer(layer.framebuffer);
    gl.deleteTexture(layer.texture);
  }
};

export { disposeRenderer };
