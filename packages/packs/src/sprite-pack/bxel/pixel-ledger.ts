/* @layer shared-storage @kind logic */
import type { BxelArt, PixelWrite } from './bxel.type';

const keyOf = ({ cell, index }: PixelWrite): string => `${cell}/${index}`;

const pixelLedger = () => {
  const kept = new Map<string, PixelWrite>();

  const add = (writes: readonly PixelWrite[]): boolean => {
    const mine = new Map<string, PixelWrite>();
    const clash = writes.some((write) => {
      const other = mine.get(keyOf(write)) ?? kept.get(keyOf(write));
      mine.set(keyOf(write), write);
      return other !== undefined && other.value !== write.value;
    });
    if (clash) return false;
    mine.forEach((write, key) => kept.set(key, write));
    return true;
  };

  const cellsFrom = (before: BxelArt['cells']): Record<string, Uint8Array> => {
    const cells: Record<string, Uint8Array> = {};
    kept.forEach(({ cell, index, value }) => {
      const pixels = cells[cell] ?? before[cell]?.slice();
      if (!pixels) return;
      pixels[index] = value;
      cells[cell] = pixels;
    });
    return cells;
  };

  return { add, cellsFrom };
};

export { pixelLedger };
