/* @layer bridge-wasm @kind logic */
import { fieldsAtOffset } from '@rotp/game-core';
import { AP_FIELD_PREFIX } from './writers.constants';
import type { PlannedWrite } from './write-plan.type';

const isKept = (offset: number): boolean => (
  fieldsAtOffset(offset).some(({ id, locked }) => locked === true || id.startsWith(AP_FIELD_PREFIX))
);

/** The writes a bulk action may make: a locked field and the multiworld bytes keep what they hold. */
const guardWrites = (writes: readonly PlannedWrite[]): PlannedWrite[] => writes.filter(({ offset }) => !isKept(offset));

export { guardWrites };
