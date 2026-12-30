/* @layer bridge-wasm @kind logic */
import { outdoorDoorsOf } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { doorSheet } from './door-sheet';
import { openHole } from './open-hole';
import { ownerOf } from './owner-of';
import { seedOf } from './seed-of';
import { DOOR_CORE_RINGS, DOOR_HALO_RINGS, DOOR_LAMP, SPREAD_PX } from './windows.constants';
import type { LightSpot } from './windows.type';

const doorSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] => outdoorDoorsOf(screenId).flatMap((door): LightSpot[] => {
  const hole = openHole(door, area), { kind } = door;
  if (!hole) return [];
  const x = (hole.left + hole.right + 1) / 2, key = ownerOf(screenId, objects, { x, y: hole.bottom - 1 });
  return [{
    key, habit: kind.id === 'house' ? 'house' : 'steady', seed: seedOf(`${String(screenId)} ${key}`), x: hole.left - SPREAD_PX, y: hole.top - SPREAD_PX,
    sheet: doorSheet(kind, hole), hot: 0, core: DOOR_CORE_RINGS, halo: DOOR_HALO_RINGS,
    lamp: { x, y: hole.bottom + DOOR_LAMP.before, height: DOOR_LAMP.height, radius: kind.reach, strength: kind.strength * DOOR_LAMP.share, color: kind.color },
  }];
});

export { doorSpots };
