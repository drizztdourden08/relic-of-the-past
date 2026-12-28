/* @layer shared-run @kind logic */
import type { SplitDef } from '../record/run-record.type';

const sameList = (a: readonly SplitDef[], b: readonly SplitDef[]): boolean =>
  a.length === b.length && a.every((split, i) => split.id === b[i]?.id && split.event === b[i]?.event);

export { sameList };
