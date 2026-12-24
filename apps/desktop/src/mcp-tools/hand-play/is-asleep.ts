/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ASLEEP_STATE, LINK_RAM } from './link-bytes.constants';

const isAsleep = (core: DevCore): boolean => devMemory.read(core, 'ram', LINK_RAM.playerState) === ASLEEP_STATE;

export { isAsleep };
