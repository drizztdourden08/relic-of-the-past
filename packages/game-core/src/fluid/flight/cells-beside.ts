/* @layer bridge-wasm @kind logic */
import { CELL_PX, CELLS, COST, EDGE_OF_VIEW } from './flight.constants';
import type { FlightEnd, FlightLand } from './flight.type';
import { insideWorld } from './inside-world';
import { isClearBetween } from './is-clear-between';
import { middleOfCell } from './middle-of-cell';
import { withoutCovered } from './without-covered';

const firstCell = (from: number): number => Math.max(0, Math.ceil(from / CELL_PX - 0.5));

const lastCell = (to: number): number => Math.min(CELLS - 1, Math.floor(to / CELL_PX - 0.5));

const cellsBeside = ({ player, camera }: FlightEnd, land: FlightLand): { cell: number; aside: number }[] => {
  const farX = land.view.width / 2 - EDGE_OF_VIEW.x, farY = land.view.height / 2 - EDGE_OF_VIEW.y, found: { cell: number; aside: number }[] = [], open = withoutCovered(land, camera);
  for (let row = firstCell(player.y - farY); row <= lastCell(player.y + farY); row += 1) {
    for (let col = firstCell(player.x - farX); col <= lastCell(player.x + farX); col += 1) {
      const cell = row * CELLS + col, middle = insideWorld(middleOfCell(cell), land.view), aside = Math.hypot(middle.x - camera.x, middle.y - camera.y) * COST.aside;
      found.push({ cell, aside: isClearBetween(open, [camera, middle], 0) ? aside : aside + COST.crossed });
    }
  }
  return found;
};

export { cellsBeside };
