/* @layer renderer-app @kind logic */
import { HEX_NIBBLE } from './light-editing.constants';

const paintOutline = (outline: readonly string[], pixels: readonly { x: number; y: number }[], isInside: boolean): string[] => {
  const rows = [...outline];
  for (const { x, y } of pixels) {
    const row = rows[y];
    const at = Math.floor(x / HEX_NIBBLE);
    const digit = row?.[at];
    if (row === undefined || digit === undefined || x < 0) continue;
    const bit = 1 << (HEX_NIBBLE - 1 - (x % HEX_NIBBLE));
    const value = parseInt(digit, 16);
    rows[y] = row.slice(0, at) + (isInside ? value | bit : value & ~bit).toString(16) + row.slice(at + 1);
  }
  return rows;
};

export { paintOutline };
