/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import type { ExitApproach, ExitPass } from './exits.type';
import { openLanes } from './open-lanes';

const entranceApproach = (tile: GridPos, pass: ExitPass): ExitApproach | null => {
  const { ground: { routes }, base } = pass;
  for (const { walk, side, backs, gate } of openLanes(tile, pass)) {
    if (gate === 'shut') continue;
    for (const back of backs) {
      const row = tile.row + (walk === 'up' ? back : -back);
      const stand = routes.nodeAt(base.row + row, base.col + tile.col + side);
      if (stand) return { stand, walk, steps: routes.costOf(stand), hops: routes.pathTo(stand).some(({ kind }) => kind === 'hop'), room: null };
    }
  }
  return null;
};

export { entranceApproach };
