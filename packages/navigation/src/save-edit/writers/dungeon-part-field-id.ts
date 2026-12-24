/* @layer bridge-wasm @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import type { DungeonPartField } from './write-plan.type';
import { PALACE_STEP, PART_PALACE } from './writers.constants';

const dungeonPartFieldId = ({ gameId }: DungeonRecord, part: DungeonPartField): string | null => {
  const { palaceIndex } = gameId;
  return palaceIndex === undefined ? null : `dungeon.${(PART_PALACE[palaceIndex] ?? palaceIndex) / PALACE_STEP}.${part}`;
};

export { dungeonPartFieldId };
