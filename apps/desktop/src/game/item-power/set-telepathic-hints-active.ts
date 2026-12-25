/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const setTelepathicHintsActive = (on: boolean): void => {
  if (itemPowerState.telepathicHintsArmed === on) return;
  itemPowerState.telepathicHintsArmed = on;
  pushItemPowerWord();
};

export { setTelepathicHintsActive };
