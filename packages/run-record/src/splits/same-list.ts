/* @layer shared-run @kind logic */
import type { SplitDef } from '../record/run-record.type';

const sameSplit = (a: SplitDef, b: SplitDef | undefined): boolean => b !== undefined && a.id === b.id && a.event === b.event;

const sameList = (a: readonly SplitDef[], b: readonly SplitDef[]): boolean =>
  a.length === b.length && a.every((split, i) => sameSplit(split, b[i]));

export { sameList };
