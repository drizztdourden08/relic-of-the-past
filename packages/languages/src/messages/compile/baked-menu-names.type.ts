/* @layer shared-game @kind types */
import type { PauseTable } from '@rotp/asset-extraction';

type PauseTables = Partial<Record<PauseTable, Uint16Array>>;

export type { PauseTables };
