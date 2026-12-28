/* @layer bridge-wasm @kind logic */
import type { ExitSource, TeleportWay } from './exits.type';
import { handTarget } from './hand-target';
import { ringFronts } from './ring-fronts';

const teleportSource = ({ id, label, tile, target, approach }: TeleportWay): ExitSource => ({
  id,
  kind: 'teleport',
  origin: 'warp-slot',
  side: null,
  walk: 'up',
  label,
  tile,
  target: handTarget(target),
  sameRoom: false,
  fronts: ringFronts(tile),
  goals: [tile],
  approach,
});

export { teleportSource };
