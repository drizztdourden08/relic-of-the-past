/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { BIG_ROCK_STATE, GROUND_STATES, LINK_RAM, SWIM_STATE } from '../link-bytes.constants';

const byte = (core: DevCore, address: number): number => devMemory.read(core, 'ram', address);

const linkAir = {
  isSwimming: (core: DevCore): boolean => byte(core, LINK_RAM.playerState) === SWIM_STATE,

  holdsBigRock: (core: DevCore): boolean => byte(core, LINK_RAM.playerState) === BIG_ROCK_STATE,

  isOffGround: (core: DevCore): boolean => {
    const state = byte(core, LINK_RAM.playerState);
    return !(GROUND_STATES.includes(state) || state === SWIM_STATE)
      || byte(core, LINK_RAM.auxiliary) !== 0 || byte(core, LINK_RAM.stunned) !== 0;
  },
};

export { linkAir };
