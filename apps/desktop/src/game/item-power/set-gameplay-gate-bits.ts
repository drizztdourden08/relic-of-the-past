/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const setGameplayGateBits = (bits: number): void => {
  itemPowerState.gameplayBits = bits;
  pushItemPowerWord();
};

export { setGameplayGateBits };
