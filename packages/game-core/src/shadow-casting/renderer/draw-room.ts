/* @layer bridge-wasm @kind logic */
import { bakeLamps } from './bake-lamps';
import { castLights } from './cast-lights';
import { castList } from './cast-list';
import { doorInputs } from './door-inputs';
import { drawGlow } from './draw-glow';
import { drawLive } from './draw-live';
import { AWAY_LIGHT, FULL_LIGHT } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, RoomLook, ShownPlace } from './renderer.type';

const drawRoom = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { burns, hasFlames, cone }: RoomLook): void => {
  const { gl, layers, passes, picture, mask } = renderer;
  const { view, time, strength } = frame;
  const { width, height } = view;
  const part = shown.at(-1);
  if (!part) return;
  bakeLamps(renderer, part.slot);
  drawLive(renderer, frame, [part]);
  const { slot, scene, place } = part;
  if (!slot.layers.lamps || !layers.live) return;
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.room.run({
    target, isFlipped: true, box: [0, 0, width, height],
    textures: { u_picture: picture, u_mask: mask, u_marks: slot.textures.marks, u_lamps: slot.layers.lamps.texture, u_live: layers.live.texture },
    floats: { u_time: time / 1000, u_strength: strength, u_zoom: target.width / width, u_burns: burns ? 1 : 0 },
    vectors: {
      u_away: hasFlames ? AWAY_LIGHT : FULL_LIGHT,
      u_view: [place.left, place.top], u_frame: [width, height], u_size: [scene.width, scene.height],
      u_drawn: frame.drawnBox ?? [0, 0, width, height], u_cone: cone ? [cone.x, cone.y, ...cone.way] : [0, 0, 0, 0],
    },
    lists: { u_cast: castList(place), u_castLight: castLights(part, frame.lights) },
  });
  drawGlow(renderer, doorInputs(renderer, frame, [part]), frame.glows);
};

export { drawRoom };
