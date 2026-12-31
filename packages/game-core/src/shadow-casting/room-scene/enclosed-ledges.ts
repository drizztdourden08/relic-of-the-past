/* @layer bridge-wasm @kind logic */
import { AROUND } from './room-scene.constants';
import type { Ledge, RoomLevels } from './room-scene.type';

const enclosedLedges = (ledges: readonly Ledge[], tiles: RoomLevels['tiles']): Ledge[] => {
  const left = new Map(ledges.filter(({ cell }) => tiles[cell] === 'cliff').map((ledge) => [ledge.cell, ledge]));
  const around = (cell: number): number[] => AROUND.map((step) => cell + step);
  const isBeside = ({ cell, high }: Ledge): boolean => around(cell).some((at) => {
    const level = tiles[at];
    return typeof level === 'number' && level < high;
  });
  let edge = [...left.values()].filter(isBeside);
  while (edge.length > 0) {
    for (const { cell } of edge) left.delete(cell);
    edge = [...new Set(edge.flatMap(({ cell }) => around(cell)))].flatMap((at) => left.get(at) ?? []);
  }
  return [...left.values()];
};

export { enclosedLedges };
