/* @layer bridge-wasm @kind logic */
import { fieldsAtOffset } from '@rotp/game-core';
import { AP_FIELD_PREFIX } from './writers.constants';
import type { PlannedWrite } from './write-plan.type';

const isKept = (offset: number): boolean => (
  fieldsAtOffset(offset).some(({ id, locked }) => locked === true || id.startsWith(AP_FIELD_PREFIX))
);

const guardWrites = (writes: readonly PlannedWrite[]): PlannedWrite[] => writes.filter(({ offset }) => !isKept(offset));

export { guardWrites };
