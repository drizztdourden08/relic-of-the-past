/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { bakeBeams } from './bake-beams';
import { bakeLamps } from './bake-lamps';
import { bakeSky } from './bake-sky';
import { castLights } from './cast-lights';
import { castList } from './cast-list';
import { doorInputs } from './door-inputs';
import { drawCasts } from './draw-casts';
import { drawFires } from './draw-fires';
import { drawGlow } from './draw-glow';
import { drawLive } from './draw-live';
import { drawnOf } from './drawn-of';
import { ROOM_SKY } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, RoomLook, ShownPlace } from './renderer.type';
import { swayShare } from './sway-share';
import { uploadLamps } from './upload-lamps';
import { uploadPlain } from './upload-plain';

const on = (part: object | null): number => (part ? 1 : 0);

const drawRoom = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { ambient, flames, plain, waterOver, movedLamps, base, corners, lamps: lampShare, fire, hidesBeyond, day }: RoomLook): void => {
  const { gl, layers, passes, picture, mask } = renderer;
  const { view, time, strength } = frame;
  const { width, height } = view;
  const part = shown.at(-1);
  if (!part) return;
  if (plain) uploadPlain(renderer, plain, waterOver);
  uploadLamps(gl, part.slot, movedLamps);
  bakeLamps(renderer, part.slot, frame.clock.hour);
  bakeBeams(renderer, part.slot, day);
  bakeSky(renderer, part.slot, ROOM_SKY, 'light');
  drawCasts(renderer, frame, [part], { light: { flat: ROOM_SKY.flat, share: 1, lamp: null }, isFlash: false });
  drawLive(renderer, frame, [part]);
  const { slot, scene, place } = part;
  const { lamps, light, beams } = slot.layers;
  if (!lamps || !light || !beams || !layers.live || !layers.casts) return;
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.room.run({
    target, isFlipped: true, box: [0, 0, width, height],
    textures: {
      u_picture: picture, u_plain: renderer.plain, u_mask: mask, u_marks: slot.textures.marks, u_lamps: lamps.texture, u_live: layers.live.texture,
      u_light: light.texture, u_casts: layers.casts.texture, u_beams: beams.texture, u_glass: slot.textures.glass, u_added: slot.textures.added,
    },
    floats: { u_time: time / 1000, u_sway: swayShare(frame), u_strength: strength, u_zoom: target.width / width, u_isDark: on(plain), u_ambient: ambient, u_flames: flames, u_feetLine: lightSwitches.feetLine ? 1 : 0, u_lampShare: lampShare, u_corners: corners, u_hasGlass: on(scene.glass), u_hasAdded: on(scene.added), u_fire: fire, u_hidesBeyond: hidesBeyond ? 1 : 0 },
    vectors: {
      u_view: [place.left, place.top], u_frame: [width, height], u_size: [scene.width, scene.height],
      u_drawn: drawnOf(frame), u_base: base, u_pane: day.pane,
    },
    lists: { u_cast: castList(place), u_castLight: castLights(part, frame.lights) },
  });
  drawFires(renderer, frame, part);
  drawGlow(renderer, doorInputs(renderer, frame, [part]), frame.glows);
};

export { drawRoom };
