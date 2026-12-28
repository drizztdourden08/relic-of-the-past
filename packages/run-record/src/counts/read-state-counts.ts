/* @layer shared-run @kind logic */
import type { StateCounts } from './state-counts.type';
import { EMPTY_STATE_COUNTS } from './state-counts.constants';

const countOf = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0);

const timeOf = (value: unknown): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);

const readStateCounts = (value: unknown): StateCounts => {
  if (typeof value !== 'object' || value === null) return { ...EMPTY_STATE_COUNTS };
  const { saves, loads, lastSaveAt, lastLoadAt } = value as Partial<Record<keyof StateCounts, unknown>>;
  return { saves: countOf(saves), loads: countOf(loads), lastSaveAt: timeOf(lastSaveAt), lastLoadAt: timeOf(lastLoadAt) };
};

export { readStateCounts };
