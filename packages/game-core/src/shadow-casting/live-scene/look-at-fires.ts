/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { NO_FIRES, roomFires } from '../../real-fire';
import type { CoreRoom } from '../core-frame';
import { BRIGHTENING_STEP, DUNGEON_MODULE } from './live-scene.constants';
import type { LiveFrame, RoomState } from './live-scene.type';
import { roomSources } from './room-sources';
import { sameRoom } from './same-room';

const lookAtFires = (state: RoomState, { core, project }: LiveFrame, room: CoreRoom): void => {
  const isBrightening = core.mainModule === DUNGEON_MODULE && core.submodule === BRIGHTENING_STEP;
  if (!state.words || (state.burnt && !isBrightening && sameRoom(state.burnt, state.words))) return;
  const tiles = room.tiles();
  if (state.burnt && sameRoom(state.burnt, tiles.words)) return;
  state.burnt = tiles.words.slice();
  state.fires = lightSwitches.realFire ? roomFires(tiles, roomSources(project, room)) : NO_FIRES;
};

export { lookAtFires };
