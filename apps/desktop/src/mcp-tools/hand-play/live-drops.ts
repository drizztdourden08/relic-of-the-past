/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { HITBOX_TOP_PX } from './hand-play.constants';

interface GroundDrop {
  slot: number;
  kind: string;
  world: Point;
  standAt: Point;
  timer: number;
  floor: 'upper' | 'lower';
}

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
export type { GroundDrop };
