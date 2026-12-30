/* @layer bridge-wasm @kind logic */
import { WATER_ATTRIBUTES } from './snow-land.constants';
import { valueAt } from './value-at';

const AROUND = [-1, 0, 1] as const;

const byWater = (attributes: Uint8Array, cols: number, count: number): Uint8Array => {
  const isWater = (tile: number, across: number, down: number): boolean => {
    const col = (tile % cols) + across, near = tile + down * cols + across;
    return col >= 0 && col < cols && near >= 0 && near < count && WATER_ATTRIBUTES.has(valueAt(attributes, near));
  };
  return Uint8Array.from({ length: count }, (_, tile) => (AROUND.some((down) => AROUND.some((across) => isWater(tile, across, down))) ? 1 : 0));
};

export { byWater };
