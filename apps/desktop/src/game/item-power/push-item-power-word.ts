/* @layer bridge-wasm @kind logic */
import { ITEM_POWER_BIT, itemPowerState } from '@rotp/game-core';
import { writeItemPowerWord } from './write-item-power-word';

const pushItemPowerWord = (): void => {
  const { settingsWord, wishPondPlanArmed, fluteDigSpotArmed, gameplayBits } = itemPowerState;
  const pondBit = wishPondPlanArmed ? ITEM_POWER_BIT.wishPondPlan : 0;
  const digSpotBit = fluteDigSpotArmed ? ITEM_POWER_BIT.fluteDigSpot : 0;
  writeItemPowerWord(settingsWord | gameplayBits | pondBit | digSpotBit);
};

export { pushItemPowerWord };
