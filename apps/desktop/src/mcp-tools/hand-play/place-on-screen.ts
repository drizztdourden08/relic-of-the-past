/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Facing, Point } from '@rotp/game-core';
import type { LiveScreen } from './hand-play.type';
import { onScreen } from './on-screen';
import { screenKey } from './screen-key';

const placeOnScreen = (core: DevCore, live: LiveScreen, point: Point, facing?: Facing): string | null => {
  const now = devTeleport.playState(core);
  if (!onScreen(live, point) || screenKey(now) !== live.key) return 'the point is not on the screen Link is on';
  const at = { x: point.x - now.areaOrigin.x, y: point.y - now.areaOrigin.y };
  const checked = devTeleport.checkPosition(core, at);
  if (!checked.ok) return `the game refused the spot (${checked.reason ?? checked.advice})`;
  const placed = devTeleport.placeLink(core, at, facing);
  return placed.ok ? null : `the game refused the placement (${placed.reason ?? placed.advice})`;
};

export { placeOnScreen };
