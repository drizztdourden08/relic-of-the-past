/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  CARVING_ENTITY_TYPE, CARVING_HOST_FIRST_COLOUR, CARVING_HOST_PALETTE, CARVING_LOOK_BYTES, CARVING_LOOK_COUNT,
  CARVING_LOOK_PALETTE_OFFSET, CARVING_LOOK_PART_COUNT_OFFSET, CARVING_LOOK_TABLE, CARVING_OFFSET_BYTES,
  CARVING_OFFSET_TABLE, CARVING_RIDDLE_COMPARES, CARVING_ROOM, CARVING_WOOD_COLOURS, CARVING_WOOD_COLOUR_SLOTS,
  CARVING_WOOD_PALETTE,
} from './carvings.constants';
import { extractPartTiles } from './extract-part-tiles';
import { extractSpriteParts } from './extract-sprite-parts';
import { ENTITY_PROPERTY_TABLES, THUMB_COMPARE } from './quest-source.constants';
import type { GbaCarvingPicture, GbaCarvings } from './quest-source.type';
import { recolourTile } from './recolour-tile';
import { thumbImmediate } from './thumb-immediate';

const signedWord = (value: number): number => (value << 16) >> 16;

const hostColour = (value: number): number => {
  if (value === 0) return 0;
  const slot = CARVING_WOOD_COLOUR_SLOTS.at(value - 1);
  if (slot === undefined) throw new Error(`A carving uses colour ${value}, which its wood colours do not have`);
  return CARVING_HOST_FIRST_COLOUR + slot;
};

const extractPicture = (rom: GbaRomReader, look: number, carving: number): GbaCarvingPicture => {
  const record = CARVING_LOOK_TABLE + (look * CARVING_RIDDLE_COMPARES.length + carving) * CARVING_LOOK_BYTES;
  const parts = extractSpriteParts(rom, rom.romUint32(record), rom.romUint32(record + CARVING_LOOK_PART_COUNT_OFFSET));
  const tiles = extractPartTiles(rom, CARVING_ROOM, parts);
  const palette = rom.romUint32(record + CARVING_LOOK_PALETTE_OFFSET);
  if (palette !== CARVING_WOOD_PALETTE) return { palette, parts, tiles };
  return {
    palette: CARVING_HOST_PALETTE,
    parts,
    tiles: tiles.map(({ tile, snes4bpp }) => ({ tile, snes4bpp: recolourTile(snes4bpp, hostColour) })),
  };
};

const extractWoodColours = (rom: GbaRomReader): number[] => {
  const slots = [...new Set<number>(CARVING_WOOD_COLOUR_SLOTS)].sort((a, b) => a - b);
  return slots.map(slot => rom.romWord(CARVING_WOOD_COLOURS + CARVING_WOOD_COLOUR_SLOTS.findIndex(at => at === slot) * 2));
};

const extractCarvings = (rom: GbaRomReader): GbaCarvings => ({
  room: CARVING_ROOM,
  properties: ENTITY_PROPERTY_TABLES.map(table => rom.romByte(table + CARVING_ENTITY_TYPE)),
  aboveRiddles: CARVING_RIDDLE_COMPARES.map(address => thumbImmediate(rom, address, THUMB_COMPARE)),
  offsets: CARVING_RIDDLE_COMPARES.map((_, carving) => {
    const at = CARVING_OFFSET_TABLE + carving * CARVING_OFFSET_BYTES;
    return { x: signedWord(rom.romWord(at)), y: signedWord(rom.romWord(at + 2)) };
  }),
  woodPalette: CARVING_HOST_PALETTE,
  woodFirstColour: CARVING_HOST_FIRST_COLOUR,
  woodColours: extractWoodColours(rom),
  pictures: Array.from({ length: CARVING_LOOK_COUNT }, (_, look) =>
    CARVING_RIDDLE_COMPARES.map((__, carving) => extractPicture(rom, look, carving))).flat(),
});

export { extractCarvings };
