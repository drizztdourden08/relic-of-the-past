/* @layer bridge-wasm @kind logic */
import { outdoorDoorsOf } from '@rotp/game-data/light-data';
import type { AreaPixels } from '../area-tiles';
import { isFlameColor } from '../flame-sway';
import type { FoundObject } from '../object-finding';
import { doorBloom } from './door-bloom';
import { doorSheet } from './door-sheet';
import { openHole } from './open-hole';
import { ownerOf } from './owner-of';
import { seedOf } from './seed-of';
import { waySheet } from './way-sheet';
import { DOOR_LAMP_SHARE, DOOR_LIGHT_FROM, DOOR_MARGIN } from './windows.constants';
import type { LightSpot } from './windows.type';

const doorSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] => outdoorDoorsOf(screenId).flatMap((door): LightSpot[] => {
  const hole = openHole(door, area), { kind, way } = door;
  if (!hole) return [];
  const x = (hole.left + hole.right + 1) / 2, key = ownerOf(screenId, objects, { x, y: hole.bottom - 1 });
  const wide = Math.max(hole.right - hole.left + 1, way?.width ?? 0) + DOOR_MARGIN * 2, at = { x: Math.floor(x - wide / 2), y: hole.top - DOOR_MARGIN };
  const size = { width: wide + 1, height: hole.bottom - hole.top + 1 + (way?.length ?? 0) + DOOR_MARGIN * 2 };
  return [{
    key, habit: kind.id === 'house' ? 'house' : 'steady', seed: seedOf(`${String(screenId)} ${key}`), ...at,
    core: doorBloom(doorSheet(kind, hole, size, at), hole, at.y), halo: waySheet(door, hole, size, at), hot: 0, hole, isDoor: true, isFire: isFlameColor(kind.color),
    lamp: way ? null : { x, y: hole.bottom, top: hole.bottom - DOOR_LIGHT_FROM, radius: kind.reach, strength: kind.strength * DOOR_LAMP_SHARE, color: kind.color },
  }];
});

export { doorSpots };
