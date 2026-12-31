/* @layer packages @kind logic */
import { readCell } from '@rotp/asset-extraction';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { FULL_BYTE, FULL_SHEET_BYTES, LAST_LOW_COLOUR } from './colours-used.constants';

const fullSheet = (): Uint8Array => new Uint8Array(FULL_SHEET_BYTES).fill(FULL_BYTE);

const coloursUsed = ({ cells }: SpriteTargetRecord, palette: string): string => {
  const highest = cells.filter((cell) => cell.palette === palette).map(({ source }) => Math.max(0, ...readCell(source, fullSheet) ?? []));
  const low = highest.some((colour) => colour > 0 && colour <= LAST_LOW_COLOUR);
  const high = highest.some((colour) => colour > LAST_LOW_COLOUR);
  if (low && high) return ' (colours 1 to 7 and 9 to 15)';
  if (high) return ' (colours 9 to 15)';
  return low ? ' (colours 1 to 7)' : '';
};

export { coloursUsed };
