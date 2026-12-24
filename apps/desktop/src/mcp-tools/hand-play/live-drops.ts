/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { HITBOX_TOP_PX } from './hand-play.constants';
import type { GroundDrop } from './live-drops.type';

const liveDrops = (core: DevCore): GroundDrop[] =>
  readLiveSprites(core).flatMap(({ slot, drop, world, timer, floor }) => (drop === null ? [] : [{
    slot,
    kind: drop,
    world,
    standAt: { x: world.x, y: world.y - HITBOX_TOP_PX },
    timer,
    floor,
  }]));

export { liveDrops };
