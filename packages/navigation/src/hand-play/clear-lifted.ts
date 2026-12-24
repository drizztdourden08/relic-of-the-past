/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { getAttrReq } from '../pathfinding/tile-attrs';
import { GRID, HOLE_ORIGIN, LIFT_NEED } from './hand-play.constants';
import type { OutdoorView } from './hand-play.type';

const isLift = (requirement: string | undefined): boolean => requirement?.startsWith(LIFT_NEED) === true;

const clearLifted = (crossing: ScreenCrossing, outdoors: OutdoorView | null): ScreenCrossing => {
  const { origin, tile, requirements } = crossing;
  if (!outdoors || origin !== HOLE_ORIGIN || !requirements.some(isLift)) return crossing;
  if (isLift(getAttrReq(outdoors.attrs[tile.row * GRID + tile.col] ?? 0))) return crossing;
  return { ...crossing, requirements: requirements.filter((requirement) => !isLift(requirement)) };
};

export { clearLifted };
