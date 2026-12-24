/* @layer renderer-components @kind logic */
import type { RawEntry, RawPick } from '../RawTab.type';

const covers = ({ offset, width }: RawEntry, at: number): boolean => at >= offset && at < offset + width;

const currentKey = (entries: readonly RawEntry[], pick: RawPick | null): string | null => {
  if (pick === null) return null;
  const { offset, fieldId } = pick;
  const row = entries.find((entry) => (fieldId === null ? covers(entry, offset) : entry.key === fieldId));
  return row?.key ?? null;
};

export { currentKey };
