/* @layer renderer-components @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import { dungeonPartFieldId } from '@rotp/navigation';
import { PALACE_STEP } from '../../../SaveStudio.constants';
import type { DungeonPart } from '../DungeonsTab.type';

const dungeonFieldId = (dungeon: DungeonRecord, part: DungeonPart): string | null => {
  if (part !== 'small-keys') return dungeonPartFieldId(dungeon, part);
  const { palaceIndex } = dungeon.gameId;
  return palaceIndex === undefined ? null : `dungeon.${palaceIndex / PALACE_STEP}.${part}`;
};

export { dungeonFieldId };
