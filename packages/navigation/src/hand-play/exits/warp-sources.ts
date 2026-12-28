/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { wasmGetRoomTravelDestinationsFor } from '@rotp/game-core';
import { overworldTarget, roomTarget } from '../../crossings/resolve-target';
import { WALK_STEP } from '../hand-play.constants';
import { cellClusters } from './cell-clusters';
import { OTHER_WORLD } from './exits.constants';
import type { ExitApproach, ExitPass, ExitSource, WayTest } from './exits.type';
import { stepBack } from './step-back';
import { teleportSource } from './teleport-source';
import { wayApproach } from './way-approach';

const warpWay = (cells: readonly GridPos[], { base }: ExitPass): WayTest => ({ node, walk, edge }) => edge.kind === 'warp'
  && cells.some(({ row, col }) => row === node.row - base.row + WALK_STEP[walk].row && col === node.col - base.col + WALK_STEP[walk].col);

const warpSources = (pass: ExitPass): ExitSource[] => {
  const { indoors, screenIndex, ground } = pass;
  const room = indoors ? wasmGetRoomTravelDestinationsFor(screenIndex)?.[0] ?? 0 : 0;
  if (indoors && room === 0) return [];
  const { target, label } = indoors ? roomTarget(room) : overworldTarget(screenIndex ^ OTHER_WORLD);
  return cellClusters(pass, 'warp').flatMap((cells): ExitSource[] => {
    const tile = cells[Math.floor(cells.length / 2)];
    const corner = cells[0];
    if (!tile || !corner) return [];
    const approach = (): ExitApproach | null => stepBack(ground, wayApproach(ground, warpWay(cells, pass)));
    return [teleportSource({ id: `warp-tile:${corner.row},${corner.col}`, label, tile, target, approach })];
  });
};

export { warpSources };
