/* @layer bridge-wasm @kind logic */
import { WIDEST_STAIR } from './room-scene.constants';
import { widestBorder } from './widest-border';

const floorToJoin = (parts: readonly number[][], partOf: Int16Array, part: number): readonly number[] | null => {
  const cells = parts[part] ?? [];
  const border = widestBorder(cells, partOf, part);
  if (!border) return null;
  const isStair = border.length <= WIDEST_STAIR && border.length * 2 <= cells.length;
  return isStair ? null : parts[border.part] ?? null;
};

export { floorToJoin };
