/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { CARRIED_STATES, LINK_RAM } from './link-bytes.constants';

const isCarried = (core: DevCore): boolean => CARRIED_STATES.includes(devMemory.read(core, 'ram', LINK_RAM.playerState));

export { isCarried };
