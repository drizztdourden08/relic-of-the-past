/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { HITBOX_TOP_PX, SCREEN_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';

const onScreen = ({ screen }: LiveScreen, point: Point): boolean =>
  point.x >= screen.origin.x && point.x < screen.origin.x + SCREEN_PX
  && point.y >= screen.origin.y - HITBOX_TOP_PX && point.y < screen.origin.y + SCREEN_PX;

export { onScreen };
