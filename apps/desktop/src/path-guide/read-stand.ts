/* @layer renderer-lib @kind logic */
import { readPathAsLink, readPathCameFrom, readPathField, readPathSave } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { GameUIState } from '@rotp/game-data';
import { potsNow } from '@app/game/pots';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { atlasMovesNow } from './atlas-moves-now';
import { LEAST_CELLS, NO_PALACE } from './path-guide.constants';
import type { PathOrder } from './path-guide.type';
import { possessionsNow } from './possessions-now';
import type { PathHouse, StandReading } from './read-stand.type';
import { seenRooms } from './seen-rooms';

const houseOf = (core: EmscriptenModule, { isIndoors, palaceIndex }: GameUIState['map']): Pick<PathOrder, 'cameFrom'> & PathHouse => {
  const asLink = readPathAsLink(core);
  if (!isIndoors) return { cameFrom: null, palace: null, asLink };
  const palace = palaceIndex & NO_PALACE;
  const door = readPathCameFrom(core);
  return { cameFrom: door?.area ?? null, palace: palace === NO_PALACE ? null : palace, asLink };
};

const readStand = (core: EmscriptenModule): StandReading | null => {
  const { map } = useGameUIStore.getState();
  const [field, save] = [readPathField(core, !map.isIndoors), readPathSave(core)];
  const here = field?.nodes[0];
  if (!field || !save || !here || field.nodes.length < LEAST_CELLS) return null;
  const { cameFrom, ...house } = houseOf(core, map);
  const index = map.isIndoors ? map.roomIndex : map.overworldAreaIndex;
  const spot = { floor: here.floor, row: here.row, column: here.col };
  const stand = { isIndoors: map.isIndoors, index, spot };
<<<<<<< HEAD
  return { field, order: { stand, cameFrom, seenRooms: seenRooms(save), has: possessionsNow(save, house), spots: potsNow.spots() } };
=======
  return { field, order: { stand, cameFrom, seenRooms: seenRooms(save), moves: atlasMovesNow(), has: possessionsNow(save, palace), spots: potsNow.spots() } };
>>>>>>> origin/master
};

export { readStand };
