/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const clearItemPower = (): void => {
  itemPowerState.settingsWord = 0;
  itemPowerState.wishPondPlanArmed = false;
  itemPowerState.fluteDigSpotArmed = false;
  itemPowerState.telepathicHintsArmed = false;
  itemPowerState.diggingGameArmed = false;
  pushItemPowerWord();
};

export { clearItemPower };
