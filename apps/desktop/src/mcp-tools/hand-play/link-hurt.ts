/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { HEALTH_PER_HEART, LINK_RAM } from './link-bytes.constants';

const linkHurt = (core: DevCore): (() => number) => {
  let health = devMemory.read(core, 'ram', LINK_RAM.health);
  let lost = 0;
  return () => {
    const now = devMemory.read(core, 'ram', LINK_RAM.health);
    lost += Math.max(0, health - now);
    health = now;
    return lost / HEALTH_PER_HEART;
  };
};

export { linkHurt };
