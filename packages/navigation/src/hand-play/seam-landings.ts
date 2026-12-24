/* @layer bridge-wasm @kind logic */
import type { FloodFillResult, GridPos } from '@rotp/game-core';
import { overworldOrigin } from '../flood/world-origin';
import { SEAM_LANDINGS } from './hand-play.constants';
import type { SpotTest } from './hand-play.type';
import { tilePixel } from './tile-pixel';

interface SeamLanding {
  screenIndex: number;
  tile: GridPos;
}

interface SeamQuery {
  from: number;
  quarters: readonly number[];
  transitions: FloodFillResult['transitions'];
  canStand: SpotTest;
}

const seamLandings = ({ from, quarters, transitions, canStand }: SeamQuery): SeamLanding[] =>
  transitions.flatMap(({ row, col, edge }) => {
    const seam = SEAM_LANDINGS.find((candidate) => candidate.edge === edge);
    const screenIndex = from + (seam?.step ?? 0);
    if (!seam || !quarters.includes(screenIndex)) return [];
    const origin = overworldOrigin(screenIndex);
    const spots = seam.row
      ? seam.row.map((line) => ({ row: line, col }))
      : (seam.col ?? []).map((line) => ({ row, col: line }));
    const isClear = canStand(tilePixel(overworldOrigin(from), { row, col }))
      && spots.every((spot) => canStand(tilePixel(origin, spot)));
    return isClear ? spots.slice(0, 1).map((tile) => ({ screenIndex, tile })) : [];
  });

export { seamLandings };
