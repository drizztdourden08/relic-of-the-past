/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { HITBOX_TOP_PX, TILE_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';

const onScreen = ({ ground }: LiveScreen, point: Point): boolean => {
  const { origin, span } = ground;
  const size = span * TILE_PX;
  return point.x >= origin.x && point.x < origin.x + size
    && point.y >= origin.y - HITBOX_TOP_PX && point.y < origin.y + size;
};

export { onScreen };
