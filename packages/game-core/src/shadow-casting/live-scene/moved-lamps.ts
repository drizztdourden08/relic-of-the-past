/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../core-frame';
import type { LampPicture } from '../height-scene';
import { lampMark, lampPictures } from '../room-scene';
import type { RoomState } from './live-scene.type';

const movedLamps = (state: RoomState, room: CoreRoom): LampPicture[] => {
  if (state.added.length === 0) return [];
  const tiles = room.tiles(), mark = lampMark(tiles, state.added);
  if (mark === state.lampMark) return [];
  state.lampMark = mark;
  return lampPictures(tiles, state.added);
};

export { movedLamps };
