/* @layer bridge-wasm @kind logic */
import type { ReachState } from '@rotp/game-core';
import { getRoomDoors } from '../simulator/interactables';
import { borderSources } from './exits/border-sources';
import { doorSources } from './exits/door-sources';
import type { ExitPass } from './exits/exits.type';
import { hasPendingEvent } from './exits/has-pending-event';
import { openingSources } from './exits/opening-sources';
import { outdoorSources } from './exits/outdoor-sources';
import { pitSources } from './exits/pit-sources';
import { specialSources } from './exits/special-sources';
import { tableSources } from './exits/table-sources';
import { warpSources } from './exits/warp-sources';
import { whirlpoolSources } from './exits/whirlpool-sources';
import { toHandExit } from './exits/to-hand-exit';
import { GRID, SPECIAL_AREAS_FROM } from './hand-play.constants';
import type { HandAreaQuery, HandExit, HandScreen } from './hand-play.type';
import type { QuarterSpot } from './quarter-screen.type';

const exitsOf = (pass: ExitPass): HandExit[] => {
  const sources = pass.indoors
    ? [...tableSources(pass), ...doorSources(pass), ...borderSources(pass), ...openingSources(pass), ...warpSources(pass), ...pitSources(pass)]
    : [...outdoorSources(pass), ...(pass.screenIndex < SPECIAL_AREAS_FROM ? borderSources(pass) : []), ...warpSources(pass), ...whirlpoolSources(pass), ...specialSources(pass)];
  const exits = new Map<string, HandExit>();
  for (const source of sources) {
    const held = exits.get(source.id);
    const exit = held?.state === 'open' ? held : toHandExit(source, pass);
    if (!held || exit.state === 'open') exits.set(source.id, exit);
  }
  return [...exits.values()];
};

const quarterScreen = ({ screenIndex, origin, base, isSplit, ground, obstacles }: QuarterSpot, query: HandAreaQuery): HandScreen => {
  const { indoors, entrance, cameFrom, here, outdoorsOf, room, whirlpools } = query;
  const outdoors = outdoorsOf(screenIndex);
  const reachable = Array.from({ length: GRID }, (_row, row) => Array.from({ length: GRID }, (_col, col): ReachState =>
    (ground.routes.nodeAt(base.row + row, base.col + col, 0) ? 1 : 0)));
  const exits = exitsOf({
    indoors,
    screenIndex,
    entrance,
    cameFrom,
    here,
    origin,
    base,
    ground,
    doors: indoors ? getRoomDoors(screenIndex) : [],
    outdoors,
    isEventPending: outdoors !== null && hasPendingEvent(outdoors),
    isSplit,
    obstacles,
    room,
    whirlpools,
  });
  return { indoors, screenIndex, origin, base, reachable, exits };
};

export { quarterScreen };
