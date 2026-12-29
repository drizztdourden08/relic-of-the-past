/* @layer bridge-wasm @kind types */
type SeedTable = 'maze' | 'minigames';

interface ItemPowerState {
  settingsWord: number;
  wishPondPlanArmed: boolean;
  fluteDigSpotArmed: boolean;
  /** The minigames whose table of the seed is in the core. They share one gate bit. */
  seedTables: Set<SeedTable>;
  telepathicHintsArmed: boolean;
  gameplayBits: number;
}

export type { ItemPowerState, SeedTable };
