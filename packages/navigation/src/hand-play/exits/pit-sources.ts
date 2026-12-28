/* @layer bridge-wasm @kind logic */
import { roomTarget } from '../../crossings/resolve-target';
import { HOLE_ORIGIN } from '../hand-play.constants';
import { cellClusters } from './cell-clusters';
import type { ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { ringFronts } from './ring-fronts';
import { wayApproach } from './way-approach';

const pitSources = (pass: ExitPass): ExitSource[] => {
  const { room: facts, ground } = pass;
  const room = facts?.pitRoom ?? null;
  if (room === null) return [];
  const [cells] = cellClusters(pass, 'pit');
  const tile = cells?.[0];
  if (!tile) return [];
  const { target, label } = roomTarget(room);
  return [{
    id: `pit:${room}`,
    kind: 'hole',
    origin: HOLE_ORIGIN,
    side: null,
    walk: 'up',
    label,
    tile,
    target: handTarget(target),
    sameRoom: false,
    fronts: ringFronts(tile),
    goals: [tile],
    approach: () => wayApproach(ground, ({ edge }) => edge.kind === 'pit'),
  }];
};

export { pitSources };
