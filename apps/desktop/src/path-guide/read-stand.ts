/* @layer renderer-lib @kind logic */
import { readPathCameFrom, readPathField, readPathSave } from '@rotp/game-core';
import type { EmscriptenModule, WalkField } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { NO_PALACE } from './path-guide.constants';
import type { PathOrder } from './path-guide.type';
import { possessionsNow } from './possessions-now';

interface StandReading {
  field: WalkField;
  order: Omit<PathOrder, 'target'>;
}

const readStand = (core: EmscriptenModule): StandReading | null => {
  const { map } = useGameUIStore.getState();
  const field = readPathField(core, !map.isIndoors);
  const save = readPathSave(core);
  const here = field?.nodes[0];
  if (!field || !save || !here) return null;
  const palace = map.palaceIndex & NO_PALACE;
  return {
    field,
    order: {
      stand: {
        isIndoors: map.isIndoors,
        index: map.isIndoors ? map.roomIndex : map.overworldAreaIndex,
        spot: { floor: here.floor, row: here.row, column: here.col },
      },
      cameFrom: map.isIndoors ? readPathCameFrom(core)?.area ?? null : null,
      has: possessionsNow(save, map.isIndoors && palace !== NO_PALACE ? palace : null),
    },
  };
};

export { readStand };
export type { StandReading };
