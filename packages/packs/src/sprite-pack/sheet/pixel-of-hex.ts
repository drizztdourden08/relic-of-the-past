/* @layer shared-storage @kind logic */
import { FULL_BYTE, HEX_BASE } from './sheet.constants';

const pixelOfHex = (hex: string): number[] => {
  const value = Number.parseInt(hex.slice(1), HEX_BASE);
  return [(value >> 16) & FULL_BYTE, (value >> 8) & FULL_BYTE, value & FULL_BYTE, FULL_BYTE];
};

export { pixelOfHex };
