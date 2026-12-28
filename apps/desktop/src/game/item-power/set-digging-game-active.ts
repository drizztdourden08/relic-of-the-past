/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const setDiggingGameActive = (on: boolean): void => {
  if (itemPowerState.diggingGameArmed === on) return;
  itemPowerState.diggingGameArmed = on;
  pushItemPowerWord();
};

export { setDiggingGameActive };
