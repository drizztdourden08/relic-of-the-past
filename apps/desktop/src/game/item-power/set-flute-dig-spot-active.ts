/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const setFluteDigSpotActive = (on: boolean): void => {
  if (itemPowerState.fluteDigSpotArmed === on) return;
  itemPowerState.fluteDigSpotArmed = on;
  pushItemPowerWord();
};

export { setFluteDigSpotActive };
