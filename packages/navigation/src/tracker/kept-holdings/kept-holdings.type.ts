/* @layer bridge-wasm @kind types */
import type { KeptHoldings } from '@rotp/randomizer';
import type { DungeonSave } from '../dungeon-notices';

interface KeptSave {
  holdings: KeptHoldings;
  dungeons: DungeonSave;
}

export type { KeptSave };
