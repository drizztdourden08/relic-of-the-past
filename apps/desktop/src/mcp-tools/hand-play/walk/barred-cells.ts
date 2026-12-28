/* @layer renderer-app @kind logic */
import { devTeleport, readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite, Point, WalkNode } from '@rotp/game-core';
import type { NodeTest, WalkDirection } from '@rotp/navigation';
import { WALK_STEP } from '@rotp/navigation';
import { HITBOX_TOP_PX, TILE_PX } from '../hand-play.constants';
import { pixelGap } from '../pixel-gap';
import { BAR_BOX_PX, BAR_NEAR_PX } from './walk.constants';
import type { WalkLeg } from './walk.type';

interface BarredCells {
  learn: (leg: WalkLeg) => LiveSprite | null;
  test: NodeTest;
}

const headingOf = (from: Point, to: Point): WalkDirection => {
  const gapX = to.x - from.x;
  const gapY = to.y - from.y;
  if (Math.abs(gapX) >= Math.abs(gapY)) return gapX < 0 ? 'left' : 'right';
  return gapY < 0 ? 'up' : 'down';
};

const isNear = (one: Point, other: Point, reach: number): boolean =>
  Math.abs(one.x - other.x) < reach && Math.abs(one.y - other.y) < reach;

const barredCells = (core: DevCore): BarredCells => {
  const spots: { at: Point; reach: number }[] = [];
  return {
    learn: (leg) => {
      const { world } = devTeleport.playState(core);
      const step = WALK_STEP[leg.kind === 'cross' ? leg.walk : headingOf(world, leg.to)];
      const ahead = { x: world.x + step.col * TILE_PX, y: world.y + step.row * TILE_PX };
      spots.push({ at: { x: ahead.x + step.col, y: ahead.y + step.row }, reach: TILE_PX - 1 });
      const inWay = readLiveSprites(core)
        .filter(({ drop, world: at }) => drop === null && pixelGap({ x: at.x, y: at.y - HITBOX_TOP_PX }, ahead) <= BAR_NEAR_PX)
        .sort((one, other) => pixelGap(one.world, ahead) - pixelGap(other.world, ahead))[0] ?? null;
      if (inWay) spots.push({ at: { x: inWay.world.x, y: inWay.world.y - HITBOX_TOP_PX }, reach: BAR_BOX_PX });
      return inWay;
    },
    test: ({ at }: WalkNode) => spots.some((spot) => isNear(at, spot.at, spot.reach)),
  };
};

export { barredCells };
export type { BarredCells };
