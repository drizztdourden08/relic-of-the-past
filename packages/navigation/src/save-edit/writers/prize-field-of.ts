/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS, fieldById } from '@rotp/game-core';
import type { SaveField } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { CRYSTAL_FIELD_PREFIX, PENDANT_FIELD_BY_PALACE } from './writers.constants';

const prizeFieldOf = ({ gameId, prizeCheckId }: DungeonRecord): SaveField | null => {
  const { palaceIndex } = gameId;
  if (palaceIndex === undefined || prizeCheckId === undefined) return null;
  const pendant = PENDANT_FIELD_BY_PALACE[palaceIndex];
  if (pendant !== undefined) return fieldById(pendant);
  return ALL_SAVE_FIELDS.find((field) => field.id.startsWith(CRYSTAL_FIELD_PREFIX) && field.palaceIndex === palaceIndex) ?? null;
};

export { prizeFieldOf };
