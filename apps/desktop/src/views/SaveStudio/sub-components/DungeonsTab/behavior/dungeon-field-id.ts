/* @layer renderer-components @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import { PALACE_STEP } from '../DungeonsTab.constants';
import type { DungeonPart } from '../DungeonsTab.type';

/** The id of a dungeon's field, from its palace index; null for a record without one. */
const dungeonFieldId = ({ gameId }: DungeonRecord, part: DungeonPart): string | null => (
  gameId.palaceIndex === undefined ? null : `dungeon.${gameId.palaceIndex / PALACE_STEP}.${part}`
);

export { dungeonFieldId };
