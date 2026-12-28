/* @layer shared-run @kind logic */
import type { StateCountKind, StateCounts } from './state-counts.type';

const countState = (counts: StateCounts, kind: StateCountKind, at: number): StateCounts =>
  kind === 'save' ? { ...counts, saves: counts.saves + 1, lastSaveAt: at } : { ...counts, loads: counts.loads + 1, lastLoadAt: at };

export { countState };
