/* @layer bridge-wasm @kind logic */
import type { CrossingTarget, ReachState, ScreenCrossing } from '@rotp/game-core';
import { gameIdLabel } from '@rotp/game-data';
import type { SimDoor } from '../simulation/types/interactable.type';
import { exitState } from './exit-state';
import { exitWalk } from './exit-walk';
import { HOP_STEPS } from './hand-play.constants';
import type { HandExit, HandExitTarget, WorldPoint } from './hand-play.type';
import { standSpot } from './stand-spot';
import { tilePixel } from './tile-pixel';

interface ExitPass {
  origin: WorldPoint;
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  doors: readonly SimDoor[];
  usableIds: ReadonlySet<string>;
}

const targetOf = ({ screenId, native }: CrossingTarget): HandExitTarget => ({
  screenId,
  name: native ? gameIdLabel(native) : null,
  room: native?.kind === 'room' ? native.room : null,
  overworld: native?.kind === 'overworld' ? native.screen : null,
  palace: native?.kind === 'room' ? native.palace ?? null : null,
});

const toHandExit = (crossing: ScreenCrossing, pass: ExitPass): HandExit => {
  const { origin, reachable, distances, doors, usableIds } = pass;
  const walk = exitWalk(crossing, reachable);
  const stand = standSpot({ reachable, distances, tile: crossing.tile, walk });
  return {
    id: crossing.id,
    kind: crossing.kind,
    origin: crossing.origin,
    side: crossing.side ?? null,
    walk,
    label: crossing.label,
    tile: crossing.tile,
    position: tilePixel(origin, crossing.tile),
    standTile: stand?.tile ?? null,
    standPosition: stand ? tilePixel(origin, stand.tile) : null,
    target: targetOf(crossing.target),
    state: exitState(crossing, doors, usableIds.has(crossing.id)),
    requirements: crossing.requirements,
    reachable: stand !== null,
    needsLedgeHop: stand !== null && stand.steps >= HOP_STEPS,
    steps: stand?.steps ?? null,
    sameRoom: crossing.isIntraRoom === true,
  };
};

export { toHandExit };
export type { ExitPass };
