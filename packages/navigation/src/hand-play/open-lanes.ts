/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { ENTRY_FAR, ENTRY_LANES, ENTRY_NEAR } from './entry-lanes.constants';
import type { EntryLane, OpenLane } from './entry-lanes.type';
import { WALK_STEP } from './hand-play.constants';
import { isReached } from './is-reached';
import { isTouchDoor } from './is-touch-door';
import type { ExitPass } from './to-hand-exit.type';

const openLanes = (tile: GridPos, { outdoors, isEventPending, reachable, standTests }: ExitPass): OpenLane[] => {
  const hasTouchDoor = outdoors !== null && isTouchDoor(tile, outdoors);
  const laneOf = ({ walk, side, gate }: EntryLane): OpenLane => {
    const spotAt = (back: number): GridPos => ({ row: tile.row - WALK_STEP[walk].row * back, col: tile.col + side });
    const isClear = (back: number): boolean => standTests.some((canStand) => canStand(spotAt(back)));
    const isDoor = hasTouchDoor && walk === 'up';
    const backs = Array.from({ length: ENTRY_FAR - gate + 1 }, (_, at) => gate + at);
    const lane = backs.slice(isDoor ? Math.max(0, backs.findIndex(isClear)) : 0);
    const end = lane.findIndex((back) => !isClear(back));
    const front = spotAt(lane[0] ?? gate);
    const isBarred = isDoor && isEventPending && !isReached(reachable, front.row, front.col);
    return { walk, side, backs: end < 0 ? lane : lane.slice(0, end), gate: isBarred ? 'shut' : 'ready' };
  };
  return ENTRY_LANES
    .map(laneOf)
    .filter(({ backs }) => backs.length > 0)
    .map((lane) => ({ ...lane, backs: lane.backs.filter((back) => back >= ENTRY_NEAR) }));
};

export { openLanes };
