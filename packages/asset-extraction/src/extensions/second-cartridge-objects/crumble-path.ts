/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import {
  CRUMBLE_PATH_LENGTH_TABLE, CRUMBLE_PATH_POINTER_TABLE, FIRST_CRUMBLE_OVERLORD, PALACE_CRUMBLE_OVERLORD, POINTER_BYTES,
} from './second-cartridge-objects.constants';

const crumblePath = (rom: GbaRomReader): number[] => {
  const path = PALACE_CRUMBLE_OVERLORD - FIRST_CRUMBLE_OVERLORD;
  const start = rom.romUint32(CRUMBLE_PATH_POINTER_TABLE + path * POINTER_BYTES);
  const steps = rom.romByte(CRUMBLE_PATH_LENGTH_TABLE + path) - 1;
  return [...rom.romSlice(start, steps)];
};

export { crumblePath };
