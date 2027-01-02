/* @layer bridge-wasm @kind logic */
import { bakeBeams } from './bake-beams';
import { bakeLamps } from './bake-lamps';
import { bakeSky } from './bake-sky';
import { drawCasts } from './draw-casts';
import { drawLive } from './draw-live';
import { ROOM_SKY } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, RoomLook, ShownPlace } from './renderer.type';
import { runRoom } from './run-room';

const drawRoomPart = (renderer: Renderer, frame: LightFrame, part: ShownPlace, { look, isFirst }: { look: RoomLook; isFirst: boolean }): void => {
  bakeLamps(renderer, part.slot, frame.clock.hour);
  bakeBeams(renderer, part.slot, look.day);
  bakeSky(renderer, part.slot, ROOM_SKY, { into: 'light' });
  drawCasts(renderer, frame, [part], { light: { flat: ROOM_SKY.flat, share: 1, lamp: null }, isFlash: false });
  drawLive(renderer, frame, [part]);
  runRoom(renderer, frame, part, { look, lift: part.scene.lift, isFirst });
};

export { drawRoomPart };
