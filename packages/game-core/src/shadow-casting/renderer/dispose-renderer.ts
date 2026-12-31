/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';
import { dropSpares } from './joined-slot';
import type { Renderer } from './renderer-state.type';

const disposeRenderer = ({ gl, quad, dust, passes, doors, fire, blade, slots: own, joinedLand, joinedRooms, picture, mask, plain, layers }: Renderer): void => {
  const slots = [...own, joinedLand, joinedRooms];
  for (const slot of [joinedLand, joinedRooms]) dropSpares(gl, slot);
  gl.deleteBuffer(quad);
  gl.deleteBuffer(dust.seeds);
  gl.deleteProgram(dust.program);
  fire.dispose();
  blade?.dispose();
  for (const pass of [...Object.values(passes), ...doors.ground, ...doors.sky, ...doors.glow, ...doors.air]) pass?.dispose();
  for (const texture of [...slots.flatMap(({ textures }) => Object.values(textures)), picture, mask, plain]) gl.deleteTexture(texture);
  for (const layer of [layers, ...slots.map((slot) => slot.layers)].flatMap((all): (Layer | null)[] => Object.values(all))) {
    if (!layer) continue;
    gl.deleteFramebuffer(layer.framebuffer);
    gl.deleteTexture(layer.texture);
  }
};

export { disposeRenderer };
