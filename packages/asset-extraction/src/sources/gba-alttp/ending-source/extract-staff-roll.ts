/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { captionTileToSnes } from './caption-tile-to-snes';
import {
  STAFF_ROLL_EMPTY, STAFF_ROLL_LINES, STAFF_ROLL_LINE_COUNT, STAFF_ROLL_NUMBER_COUNT, STAFF_ROLL_NUMBER_LINES,
} from './staff-roll.constants';

const lineWords = (rom: GbaRomReader, address: number): number[] => {
  const column = rom.romWord(address);
  if (column === STAFF_ROLL_EMPTY) return [];
  const length = rom.romWord(address + 2);
  const tiles = Array.from({ length: (length + 1) >> 1 }, (_, index) => captionTileToSnes(rom.romWord(address + 4 + index * 2)));
  return [column, length, ...tiles];
};

const extractStaffRoll = (rom: GbaRomReader): number[] => {
  const count = rom.romUint32(STAFF_ROLL_LINE_COUNT);
  const addresses = Array.from({ length: count }, (_, line) => rom.romUint32(STAFF_ROLL_LINES + line * 4));
  const numberRows = Array.from({ length: STAFF_ROLL_NUMBER_COUNT }, (_, row) =>
    addresses.indexOf(rom.romUint32(STAFF_ROLL_NUMBER_LINES + row * 4)) - 1);
  let end = 1 + STAFF_ROLL_NUMBER_COUNT + count;
  const lines = addresses.map((address) => lineWords(rom, address));
  const offsets = lines.map((line) => {
    end += line.length;
    return line.length === 0 ? 0 : end - line.length;
  });
  return [count, ...numberRows, ...offsets, ...lines.flat()];
};

export { extractStaffRoll };
