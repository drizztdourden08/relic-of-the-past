/* @layer bridge-wasm @kind logic */
import type { Box } from '../gl-passes';
import { landScissor } from '../joined-land';
import { bakeBeams } from './bake-beams';
import { drawCasts } from './draw-casts';
import { drawLive } from './draw-live';
import { followJoined, seenOf } from './joined-slot';
import { ROOM_SKY } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { JoinedRoom } from './joined-room.type';
import type { LightFrame, ShownPlace } from './renderer.type';
import { runRoom } from './run-room';
import { uploadLamps } from './upload-lamps';
import { uploadPlain } from './upload-plain';

const drawJoinedRooms = (renderer: Renderer, frame: LightFrame, part: ShownPlace, rooms: readonly JoinedRoom[]): void => {
  const { gl, joined } = renderer, [played] = rooms, target = { width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  if (!played) return;
  for (const { look } of rooms) uploadLamps(gl, joined, look.movedLamps);
  const dark = rooms.find(({ look }) => look.plain !== null)?.look;
  if (dark?.plain) uploadPlain(renderer, dark.plain, dark.waterOver);
  followJoined(renderer, joined, frame, ROOM_SKY);
  bakeBeams(renderer, joined, played.look.day);
  drawCasts(renderer, frame, [part], { light: { flat: ROOM_SKY.flat, share: 1, lamp: null }, isFlash: false });
  drawLive(renderer, frame, [part]);
  const boxOf = ({ rect }: JoinedRoom): Box | null => {
    const scissor = landScissor({ land: rect, seen: seenOf(frame), target, isFlipped: true });
    return scissor && [...scissor];
  };
  for (const [at, room] of rooms.entries()) {
    const { look, lift } = room, scissor = at === 0 ? undefined : boxOf(room);
    if (scissor === null) continue;
    runRoom(renderer, frame, part, { look, lift, isFirst: at === 0, isJoined: true, ...(scissor ? { scissor } : {}) });
  }
};

export { drawJoinedRooms };
