/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { collectCrossings } from '../../crossings';
import { overworldTarget } from '../../crossings/resolve-target';
import { usesCachedEntrance } from '../../simulator/screen-resolve/uses-cached-entrance';
import { SIDE_WALK } from '../hand-play.constants';
import { LEAVE_REACH, STAIR_REACH } from './exits.constants';
import type { ExitPass, ExitSource, WayTest } from './exits.type';
import { handTarget } from './hand-target';
import { ringFronts } from './ring-fronts';
import { stepBack } from './step-back';
import { wayApproach } from './way-approach';

const REACHES: Readonly<Record<string, number>> = {
  'room-door': LEAVE_REACH, 'exit-table': LEAVE_REACH * 4, 'room-stair': STAIR_REACH, 'room-border': STAIR_REACH, 'warp-slot': STAIR_REACH,
};

const nearWay = ({ origin, tile }: ScreenCrossing, isLeaving: boolean): WayTest => ({ node, edge }) => {
  const reach = REACHES[origin] ?? 0;
  const fits = isLeaving ? edge.kind === 'leave' : edge.kind === 'room' || edge.kind === 'other';
  return fits && Math.abs(node.row - tile.row) <= reach && Math.abs(node.col - tile.col) <= reach;
};

const tableSource = (crossing: ScreenCrossing, { ground, screenIndex, cameFrom }: ExitPass): ExitSource => {
  const { id, kind, origin, side, label, tile, target } = crossing;
  const isCached = origin === 'room-door' && usesCachedEntrance(screenIndex);
  const way = isCached ? overworldTarget(cameFrom) : { target, label };
  const isLeaving = origin === 'room-door' || origin === 'exit-table';
  return {
    id,
    kind,
    origin,
    side: side ?? null,
    walk: (side && SIDE_WALK[side]) ?? 'up',
    label: way.label,
    tile,
    target: handTarget(way.target),
    sameRoom: false,
    fronts: ringFronts(tile),
    approach: () => {
      const approach = wayApproach(ground, nearWay(crossing, isLeaving));
      return origin === 'room-stair' ? stepBack(ground, approach) : approach;
    },
  };
};

const ownEntrances = (crossings: readonly ScreenCrossing[], entrance: number): ScreenCrossing[] => {
  const ways = crossings.filter(({ origin }) => origin === 'room-door');
  const own = ways.filter(({ id }) => id === `ent:${entrance}`);
  const isShared = ways.some((way) => ways.some((other) => other !== way && other.tile.row === way.tile.row && other.tile.col === way.tile.col));
  return isShared && own.length > 0 ? own : ways;
};

const tableSources = (pass: ExitPass): ExitSource[] => {
  const { entrances } = collectCrossings({ isIndoors: true, roomIndex: pass.screenIndex, owScreenIndex: 0, items: [] });
  const ways = ownEntrances(entrances, pass.entrance);
  const tables = entrances.filter(({ origin }) => ['room-stair', 'room-border', 'warp-slot'].includes(origin)
    || (origin === 'exit-table' && ways.length === 0));
  return [...ways, ...tables].map((crossing) => tableSource(crossing, pass));
};

export { tableSources };
