/* @layer bridge-wasm @kind logic */
import type { ItemPowerState } from './item-power-state.type';

const itemPowerState: ItemPowerState = {
  settingsWord: 0,
  wishPondPlanArmed: false,
  fluteDigSpotArmed: false,
  seedTables: new Set(),
  telepathicHintsArmed: false,
  gameplayBits: 0,
};

export { itemPowerState };
