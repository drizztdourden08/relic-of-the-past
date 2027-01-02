/* @layer bridge-wasm @kind logic */
import { CELL_PX, CELLS } from './flight.constants';
import type { WorldPoint } from './flight.type';

const middleOfCell = (cell: number): WorldPoint => ({ x: ((cell % CELLS) + 0.5) * CELL_PX, y: (Math.floor(cell / CELLS) + 0.5) * CELL_PX });

export { middleOfCell };
