/* @layer bridge-wasm @kind logic */
import { evenPoints } from './even-points';
import type { FlightEnd, FlightTree, FlightWay, WorldPoint } from './flight.type';
import { WAY_POINTS } from './flight-way.constants';
import { insideWorld } from './inside-world';
import { lengthsOf } from './lengths-of';
import { middleOfCell } from './middle-of-cell';
import { smoothWay } from './smooth-way';
import { startCell } from './start-cell';
import { tightWay } from './tight-way';

const cellsOnWay = ({ next }: FlightTree, from: number): number[] => {
  const cells: number[] = [];
  for (let cell = from; cell >= 0; cell = next[cell] ?? -1) cells.push(cell);
  return cells;
};

const evenWay = (way: readonly WorldPoint[], { first, last }: { first: number; last: number }): FlightWay => {
  const lengths = lengthsOf(way), whole = Math.max(1, lengths.at(-1) ?? 1), most = WAY_POINTS - 1;
  const points = evenPoints(way, Array.from({ length: WAY_POINTS }, (_, at) => at / most));
  return { points, starts: Math.ceil(((lengths[first] ?? 0) / whole) * most), lands: Math.floor(((lengths[last] ?? whole) / whole) * most) };
};

const flightWay = (tree: FlightTree, start: FlightEnd): FlightWay => {
  const { land } = tree.field, cells = cellsOnWay(tree, startCell(tree, start));
  const middles = cells.map((cell) => insideWorld(middleOfCell(cell), land.view));
  const tight = tightWay(land, { points: [start.camera, ...middles, tree.target.camera], starts: 1, lands: middles.length });
  const way = evenWay(tight, { first: 1, last: tight.length - 2 });
  return { ...way, points: smoothWay(land, way) };
};

export { flightWay };
