/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import type { Point, TeleportReport } from './dev-tools.type';
import type { LoadedAim } from './overworld-place.type';
import { overworldScreenOf } from './overworld-screen-of';
import { SETTLE_SEEDS } from './overworld-screens.constants';
import { screenCorner } from './screen-corner';

const settleInQuarter = ({ core, loaded, facing, flags }: LoadedAim, quarter: number): TeleportReport | null => {
  if (overworldScreenOf(loaded.world, loaded.index) === quarter) return loaded;
  const corner = screenCorner(quarter);
  const { areaOrigin } = loaded;
  const isInside = (at: Point): boolean =>
    overworldScreenOf({ x: at.x + areaOrigin.x, y: at.y + areaOrigin.y }, loaded.index) === quarter;
  for (const seed of SETTLE_SEEDS) {
    const at = { x: corner.x - areaOrigin.x + seed.x, y: corner.y - areaOrigin.y + seed.y };
    const checked = devTeleport.checkPosition(core, at);
    const spot = checked.ok ? at : checked.suggestion;
    if (!spot || !isInside(spot)) continue;
    const placed = devTeleport.placeLink(core, spot, facing, flags);
    if (placed.ok) return placed;
  }
  return null;
};

export { settleInQuarter };
