/* @layer bridge-wasm @kind types */
type SeedTable = 'maze' | 'medallions' | 'minigames';

interface ItemPowerState {
  settingsWord: number;
  wishPondPlanArmed: boolean;
  fluteDigSpotArmed: boolean;
  /** What the seed has a table for in the core. They all share one gate bit. */
  seedTables: Set<SeedTable>;
  telepathicHintsArmed: boolean;
  gameplayBits: number;
}

export type { ItemPowerState, SeedTable };
