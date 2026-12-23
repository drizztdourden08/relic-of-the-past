/* @layer bridge-wasm @kind logic */
import { writeField } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { prizeFieldOf } from './prize-field-of';
import type { PlannedWrite } from './write-plan.type';

/** The write that gives or takes back the dungeon's pendant or crystal. */
const prizeWrites = (dungeon: DungeonRecord, block: Uint8Array, held: boolean): readonly PlannedWrite[] => {
  const field = prizeFieldOf(dungeon);
  return field === null ? [] : writeField(block, field, held ? 1 : 0);
};

export { prizeWrites };
