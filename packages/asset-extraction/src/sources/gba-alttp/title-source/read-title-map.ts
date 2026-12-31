/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { END_OF_PATCH, TITLE_ENGLISH_MAP, TITLE_LOGO_MAP, TITLE_MAP_IN_VRAM } from './title-source.constants';
import { PATCH_HEAD, PATCH_LIMIT } from './read-title-map.constants';

const readTitleMap = (rom: GbaRomReader): Buffer => {
  const map = Buffer.from(decompressGbaLz77(rom, gbaAddressToOffset(TITLE_LOGO_MAP)).data);
  const patch = rom.romSlice(TITLE_ENGLISH_MAP, PATCH_LIMIT);
  for (let at = 0; patch.readUInt16LE(at) !== END_OF_PATCH;) {
    const target = patch.readUInt16LE(at) - TITLE_MAP_IN_VRAM, bytes = patch.readUInt16LE(at + 2) * 2;
    patch.copy(map, target, at + PATCH_HEAD, at + PATCH_HEAD + bytes);
    at += PATCH_HEAD + bytes;
  }
  return map;
};

export { readTitleMap };
