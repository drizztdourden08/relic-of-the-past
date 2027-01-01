/* @layer bridge-wasm @kind logic */
import { doorInputs } from './door-inputs';
import { drawBlade } from './draw-blade';
import { drawFires } from './draw-fires';
import { drawGlow } from './draw-glow';
import { drawJoinedRooms } from './draw-joined-rooms';
import { drawRoomPart } from './draw-room-part';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, RoomLook, ShownPlace } from './renderer.type';
import { uploadLamps } from './upload-lamps';
import { uploadPlain } from './upload-plain';

const drawRoom = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], look: RoomLook): void => {
  for (const pass of renderer.doors.ground) pass.prepareExit?.();
  const [first] = shown;
  if (renderer.isJoined && first) {
    drawJoinedRooms(renderer, frame, first, frame.rooms ?? []);
    drawFires(renderer, frame, first);
    drawGlow(renderer, doorInputs(renderer, frame, shown), frame.glows);
    drawBlade(renderer, frame);
    return;
  }
  const { plain, waterOver, movedLamps } = look, newest = renderer.slots[frame.places.length - 1];
  if (plain) uploadPlain(renderer, plain, waterOver);
  if (newest) uploadLamps(renderer.gl, newest, movedLamps);
  for (const [at, part] of shown.entries()) drawRoomPart(renderer, frame, part, { look, isFirst: at === 0 });
  for (const part of shown) drawFires(renderer, frame, part);
  drawGlow(renderer, doorInputs(renderer, frame, shown), frame.glows);
  drawBlade(renderer, frame);
};

export { drawRoom };
