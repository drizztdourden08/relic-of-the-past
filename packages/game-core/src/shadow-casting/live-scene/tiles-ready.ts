/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import { DUNGEON_MODULE, PAUSE_MODULE, ROOM_MODULES } from './live-scene.constants';
import type { RoomState } from './live-scene.type';
import { sameRoom } from './same-room';

const isSettled = ({ mainModule, submodule }: CoreLightFrame): boolean => mainModule === PAUSE_MODULE || (mainModule === DUNGEON_MODULE && submodule === 0);

const settle = (state: RoomState, colors: Uint16Array): void => {
  if (state.colors && !sameRoom(state.colors, colors)) state.words = null;
  Object.assign(state, { before: null, seen: null });
};

const tilesReady = (state: RoomState, core: CoreLightFrame, room: CoreRoom): boolean => {
  if (isSettled(core)) {
    if (state.before ?? state.seen) settle(state, room.tiles().cgram);
    return true;
  }
  if (state.words || !ROOM_MODULES.has(core.mainModule)) return false;
  const { words } = room.tiles(), isSteady = state.seen !== null && sameRoom(state.seen, words);
  state.seen = words.slice();
  return isSteady && !(state.before?.words && sameRoom(state.before.words, words));
};

export { tilesReady };
