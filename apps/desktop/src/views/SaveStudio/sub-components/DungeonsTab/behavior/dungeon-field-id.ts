/* @layer renderer-components @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import { PALACE_STEP } from '../../../SaveStudio.constants';
import type { DungeonPart } from '../DungeonsTab.type';

const dungeonFieldId = ({ gameId }: DungeonRecord, part: DungeonPart): string | null => (
  gameId.palaceIndex === undefined ? null : `dungeon.${gameId.palaceIndex / PALACE_STEP}.${part}`
);

export { dungeonFieldId };
