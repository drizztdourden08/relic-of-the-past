/* @layer bridge-wasm @kind types */
type SeedTable =
  | 'bushes' | 'enemies' | 'entrances' | 'flying' | 'gba' | 'goal' | 'maze' | 'medallions' | 'minigames' | 'one-hit' | 'open-start' | 'pots'
  | 'sellers' | 'start-items' | 'tellers' | 'traps' | 'universal-keys' | 'handed-back';

interface ItemPowerState {
  settingsWord: number;
  wishPondPlanArmed: boolean;
  fluteDigSpotArmed: boolean;
  seedTables: Set<SeedTable>;
  telepathicHintsArmed: boolean;
  gameplayBits: number;
}

export type { ItemPowerState, SeedTable };
