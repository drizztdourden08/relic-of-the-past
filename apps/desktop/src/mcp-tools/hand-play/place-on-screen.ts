/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Facing, Point } from '@rotp/game-core';
import type { LiveScreen } from './hand-play.type';
import { offAreaText } from './off-area-text';
import { onScreen } from './on-screen';
import { screenKey } from './screen-key';

const placeOnScreen = (core: DevCore, live: LiveScreen, point: Point, facing?: Facing): string | null => {
  const now = devTeleport.playState(core);
  if (screenKey(now) !== live.key) return 'Link left the screen on the way';
  if (!onScreen(live, point)) return offAreaText(live);
  const at = { x: point.x - now.areaOrigin.x, y: point.y - now.areaOrigin.y };
  const checked = devTeleport.checkPosition(core, at);
  if (!checked.ok) return `the game refused the spot (${checked.reason ?? checked.advice})`;
  const placed = devTeleport.placeLink(core, at, facing);
  return placed.ok ? null : `the game refused the placement (${placed.reason ?? placed.advice})`;
};

export { placeOnScreen };
