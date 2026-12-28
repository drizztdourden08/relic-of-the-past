/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { collectCrossings } from '../../crossings';
import { HOLE_ORIGIN, WALK_STEP } from '../hand-play.constants';
import { doorFronts } from './door-fronts';
import { entranceTarget } from './entrance-target';
import { entranceApproach } from './entrance-approach';
import { PIT_REACH } from './exits.constants';
import type { ExitPass, ExitSource, WayTest } from './exits.type';
import { ringFronts } from './ring-fronts';
import { wayApproach } from './way-approach';

const holeWay = ({ tile }: ScreenCrossing, { base, ground }: ExitPass): WayTest => ({ node, walk, edge }) => {
  if (edge.kind !== 'pit') return false;
  const fallen = edge.to === null ? null : ground.field.nodes[edge.to];
  const step = WALK_STEP[walk];
  const at = fallen ?? { row: node.row + step.row, col: node.col + step.col };
  return Math.abs(at.row - base.row - tile.row) <= PIT_REACH && Math.abs(at.col - base.col - tile.col) <= PIT_REACH;
};

const outdoorSource = (crossing: ScreenCrossing, pass: ExitPass): ExitSource => {
  const { id, kind, origin, label, tile } = crossing;
  const target = entranceTarget(crossing, pass);
  const isHole = origin === HOLE_ORIGIN;
  return {
    id,
    kind,
    origin,
    side: null,
    walk: 'up',
    label: target.name ?? label,
    tile,
    target,
    sameRoom: false,
    fronts: isHole ? ringFronts(tile) : doorFronts({ row: tile.row + 1, col: tile.col + 1 }, 'up'),
    ...(isHole ? { goals: [tile, { row: tile.row + 1, col: tile.col }, { row: tile.row, col: tile.col + 1 }] } : {}),
    approach: () => (isHole ? wayApproach(pass.ground, holeWay(crossing, pass)) : entranceApproach(tile, pass)),
  };
};

const outdoorSources = (pass: ExitPass): ExitSource[] =>
  collectCrossings({ isIndoors: false, roomIndex: 0, owScreenIndex: pass.screenIndex, items: [] })
    .entrances.map((crossing) => outdoorSource(crossing, pass));

export { outdoorSources };
