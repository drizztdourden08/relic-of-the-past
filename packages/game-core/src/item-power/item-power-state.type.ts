/* @layer bridge-wasm @kind types */
type SeedTable = 'maze' | 'medallions' | 'minigames' | 'sellers' | 'start-items';

interface ItemPowerState {
  settingsWord: number;
  wishPondPlanArmed: boolean;
  fluteDigSpotArmed: boolean;
  seedTables: Set<SeedTable>;
  telepathicHintsArmed: boolean;
  gameplayBits: number;
}

export type { ItemPowerState, SeedTable };
