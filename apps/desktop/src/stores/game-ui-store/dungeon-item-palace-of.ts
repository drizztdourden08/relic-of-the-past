/* @layer renderer-stores @kind logic */
import { getDungeon } from '@rotp/game-data';
import type { GameUIState } from '@rotp/game-data';
import { FOUR_SWORD_DUNGEON } from './dungeon-item-palace.constants';

const dungeonItemPalaceOf = ({ map, fourSword }: Pick<GameUIState, 'fourSword' | 'map'>): number => {
  if (!fourSword.isInside) return map.palaceIndex;
  return getDungeon(FOUR_SWORD_DUNGEON).gameId.palaceIndex ?? map.palaceIndex;
};

export { dungeonItemPalaceOf };
