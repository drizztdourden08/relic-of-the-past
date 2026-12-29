/* @layer bridge-wasm @kind logic */
import { ITEM_POWER_BIT, itemPowerState } from '@rotp/game-core';
import { writeItemPowerWord } from './write-item-power-word';

const pushItemPowerWord = (): void => {
  const { settingsWord, wishPondPlanArmed, fluteDigSpotArmed, seedTables, telepathicHintsArmed, gameplayBits } = itemPowerState;
  const pondBit = wishPondPlanArmed ? ITEM_POWER_BIT.wishPondPlan : 0;
  const digSpotBit = fluteDigSpotArmed ? ITEM_POWER_BIT.fluteDigSpot : 0;
  const seedTablesBit = seedTables.size > 0 ? ITEM_POWER_BIT.seedTables : 0;
  const hintsBit = telepathicHintsArmed ? ITEM_POWER_BIT.telepathicHints : 0;
  writeItemPowerWord(settingsWord | gameplayBits | pondBit | digSpotBit | seedTablesBit | hintsBit);
};

export { pushItemPowerWord };
