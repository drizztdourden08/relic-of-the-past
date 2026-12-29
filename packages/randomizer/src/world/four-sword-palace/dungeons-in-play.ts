/* @layer shared-game @kind logic */
import { DUNGEON_ORDER } from '../fill/dungeon-order.constants';
import { PALACE_DUNGEON } from './four-sword-palace.constants';
import type { DungeonId } from '@rotp/game-data';

const dungeonsInPlay = (fourSwordPalace: boolean | undefined): readonly DungeonId[] =>
  (fourSwordPalace === true ? [...DUNGEON_ORDER, PALACE_DUNGEON] : DUNGEON_ORDER);

export { dungeonsInPlay };
