/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { castLights } from './cast-lights';
import { castList } from './cast-list';
import { drawnOf } from './drawn-of';
import type { Renderer } from './renderer-state.type';
import type { RoomRun } from './joined-room.type';
import type { LightFrame, ShownPlace } from './renderer.type';
import { slideOf } from './slide-of';
import { swayShare } from './sway-share';

const on = (part: object | null): number => (part ? 1 : 0);

const glassOf = (glass: object | null): number => (lightSwitches.roomWindows ? on(glass) : 0);

const runRoom = (renderer: Renderer, frame: LightFrame, part: ShownPlace, { look, lift, isFirst, isJoined = false, scissor }: RoomRun): void => {
  const { slot, scene, place } = part, { ambient, flames, plain, base, corners, lamps: lampShare, fire, hidesBeyond, isClosing, day, slide } = look, { gl, layers, passes, picture, mask } = renderer;
  const { time, strength, dim, view: { width, height } } = frame, slid = slideOf(slide), { lamps, light, beams } = slot.layers;
  if (!lamps || !light || !beams || !layers.live || !layers.casts) return;
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.room.run({
    target, isFlipped: true, box: [0, 0, width, height], ...(scissor ? { scissor } : {}),
    textures: {
      u_picture: picture, u_plain: renderer.plain, u_mask: mask, u_marks: slot.textures.marks, u_lamps: lamps.texture, u_live: layers.live.texture,
      u_light: light.texture, u_casts: layers.casts.texture, u_beams: beams.texture, u_glass: slot.textures.glass, u_added: slot.textures.added,
    },
    floats: { u_time: time / 1000, u_sway: swayShare(frame), u_isClosing: Number(isClosing), u_bright: dim?.bright ?? 1, u_strength: strength, u_zoom: target.width / width, u_isDark: on(plain), u_ambient: ambient, u_flames: flames, u_feetLine: Number(lightSwitches.feetLine), u_lampShare: lampShare, u_corners: corners, u_lift: lift, u_hasGlass: glassOf(scene.glass), u_hasAdded: on(scene.added), u_fire: fire, u_hidesBeyond: Number(hidesBeyond), u_brightBeyond: Number(!isJoined), u_isFirst: Number(isFirst), u_slid: slid.by },
    vectors: {
      u_view: [place.left, place.top], u_frame: [width, height], u_size: [scene.width, scene.height],
      u_drawn: drawnOf(frame), u_slide: slid.box, u_base: base, u_pane: day.pane,
    },
    lists: { u_cast: castList(place), u_castLight: castLights(part, frame.lights) },
  });
};

export { runRoom };
