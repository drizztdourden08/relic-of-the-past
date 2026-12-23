/* @layer bridge-wasm @kind logic */
import type { CrossingTarget, ScreenCrossing } from '@rotp/game-core';
import { gameIdLabel } from '@rotp/game-data';
import { exitState } from './exit-state';
import { exitWalk } from './exit-walk';
import { ENTRANCE_BACKS, ENTRANCE_ORIGIN, HOP_STEPS, STAND_BACKS } from './hand-play.constants';
import type { HandExit, HandExitTarget } from './hand-play.type';
import { standSpot } from './stand-spot';
import { tilePixel } from './tile-pixel';
import type { ExitPass } from './to-hand-exit.type';

const targetOf = ({ screenId, native }: CrossingTarget): HandExitTarget => ({
  screenId,
  name: native ? gameIdLabel(native) : null,
  room: native?.kind === 'room' ? native.room : null,
  overworld: native?.kind === 'overworld' ? native.screen : null,
  palace: native?.kind === 'room' ? native.palace ?? null : null,
});

const toHandExit = (crossing: ScreenCrossing, pass: ExitPass): HandExit => {
  const { origin, reachable, distances, doors, usableIds, standTests } = pass;
  const walk = exitWalk(crossing, reachable);
  const backs = crossing.origin === ENTRANCE_ORIGIN ? ENTRANCE_BACKS : STAND_BACKS;
  const stand = standSpot({ reachable, distances, standTests, backs, tile: crossing.tile, walk });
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
