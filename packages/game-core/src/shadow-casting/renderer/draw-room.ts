/* @layer bridge-wasm @kind logic */
import { bakeLamps } from './bake-lamps';
import { castList } from './cast-list';
import { drawCasts } from './draw-casts';
import { lampOfCast } from './lamp-of-cast';
import type { LightFrame, Renderer, RoomLook, ShownPlace } from './renderer.type';

const drawRoom = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { burns, cone }: RoomLook): void => {
  const { gl, layers, passes, picture, mask } = renderer;
  const { view, time, strength } = frame;
  const { width, height } = view;
  const part = shown.at(-1);
  if (!part) return;
  bakeLamps(renderer, part.slot);
  drawCasts(renderer, frame, [part], lampOfCast(cone));
  const { slot, scene, place } = part;
  if (!slot.layers.lamps || !layers.casts) return;
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.room.run({
    target, isFlipped: true, box: [0, 0, width, height],
    textures: { u_picture: picture, u_mask: mask, u_marks: slot.textures.marks, u_lamps: slot.layers.lamps.texture, u_casts: layers.casts.texture },
    floats: { u_time: time / 1000, u_strength: strength, u_zoom: target.width / width, u_burns: burns ? 1 : 0 },
    vectors: {
      u_view: [place.left, place.top], u_frame: [width, height], u_size: [scene.width, scene.height],
      u_drawn: frame.drawnBox ?? [0, 0, width, height], u_cone: cone ? [cone.x, cone.y, ...cone.way] : [0, 0, 0, 0],
    },
    lists: { u_cast: castList(place) },
  });
};

export { drawRoom };
