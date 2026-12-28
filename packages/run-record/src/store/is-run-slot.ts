/* @layer shared-run @kind logic */
import type { RunSlot } from '../record/run-record.type';

const isRunSlot = (value: number): value is RunSlot => value === 0 || value === 1 || value === 2;

export { isRunSlot };
