/* @layer bridge-wasm @kind types */
type SeedTable =
  | 'bushes' | 'enemies' | 'entrances' | 'flying' | 'maze' | 'medallions' | 'minigames' | 'open-start' | 'sellers' | 'start-items' | 'tellers'
  | 'universal-keys';

interface ItemPowerState {
  settingsWord: number;
  wishPondPlanArmed: boolean;
  fluteDigSpotArmed: boolean;
  seedTables: Set<SeedTable>;
  telepathicHintsArmed: boolean;
  gameplayBits: number;
}

export type { ItemPowerState, SeedTable };
