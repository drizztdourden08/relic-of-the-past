/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ADDED_FALLING_PATH, FALLING_PATH_DIRECTIONS, FALLING_PATH_LENGTHS, FALLING_PATH_POINTERS, FALLING_PATH_X_OFFSETS,
  FALLING_PATH_Y_OFFSETS, POINTER_BYTES,
} from './overlord-source.constants';

const extractAddedFallingPath = (rom: GbaRomReader): Buffer => {
  const steps = rom.romByte(FALLING_PATH_LENGTHS + ADDED_FALLING_PATH) - 1;
  const path = rom.romUint32(FALLING_PATH_POINTERS + ADDED_FALLING_PATH * POINTER_BYTES);
  return Buffer.concat([
    rom.romSlice(FALLING_PATH_X_OFFSETS, FALLING_PATH_DIRECTIONS),
    rom.romSlice(FALLING_PATH_Y_OFFSETS, FALLING_PATH_DIRECTIONS),
    rom.romSlice(path, steps),
  ]);
};

export { extractAddedFallingPath };
