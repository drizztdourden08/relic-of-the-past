/* @layer shared-run @kind types */
interface StateCounts {
  saves: number;
  loads: number;
  lastSaveAt: number | null;
  lastLoadAt: number | null;
}

type StateCountKind = 'save' | 'load';

export type { StateCountKind, StateCounts };
