/* @layer renderer-lib @kind logic */
import { readPathCameFrom, readPathField, readPathSave } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { GameUIState } from '@rotp/game-data';
import { potSpotsOf } from '@rotp/randomizer';
import { getSessionState } from '@app/game/randomizer-client/session-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { atlasMovesNow } from './atlas-moves-now';
import { LEAST_CELLS, NO_PALACE } from './path-guide.constants';
import type { PathOrder } from './path-guide.type';
import { possessionsNow } from './possessions-now';
import type { StandReading } from './read-stand.type';
import { seenRooms } from './seen-rooms';

const houseOf = (core: EmscriptenModule, { isIndoors, palaceIndex }: GameUIState['map']): Pick<PathOrder, 'cameFrom'> & { palace: number | null } => {
  if (!isIndoors) return { cameFrom: null, palace: null };
  const palace = palaceIndex & NO_PALACE;
  const door = readPathCameFrom(core);
  return { cameFrom: door?.area ?? null, palace: palace === NO_PALACE ? null : palace };
};

const readStand = (core: EmscriptenModule): StandReading | null => {
  const { map } = useGameUIStore.getState();
  const [field, save] = [readPathField(core, !map.isIndoors), readPathSave(core)];
  const here = field?.nodes[0];
  if (!field || !save || !here || field.nodes.length < LEAST_CELLS) return null;
  const { cameFrom, palace } = houseOf(core, map);
  const index = map.isIndoors ? map.roomIndex : map.overworldAreaIndex;
  const spot = { floor: here.floor, row: here.row, column: here.col };
  const stand = { isIndoors: map.isIndoors, index, spot };
  const spots = potSpotsOf(getSessionState().placement?.pots);
  return { field, order: { stand, cameFrom, seenRooms: seenRooms(save), moves: atlasMovesNow(), has: possessionsNow(save, palace), spots } };
};

export { readStand };
