/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { decode4bppTileset } from '../../../graphics/bitplane-decoder';
import { decodeGbaPacked4bppTile } from '../../../graphics/gba-native';
import type { ImageBuffer } from '../../../graphics/png-writer';
import type { SpriteBuffer } from '../../../item-sprites/extract-items/extract-items.type';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { extractBasketPanel } from '../quest-source';
import { clearOutside } from './clear-outside';
import { paintTiles } from './paint-tiles';
import {
  BASKET_COLUMNS, MENU_SWORD_COLOURS, MENU_SWORD_SHEET, MENU_SWORD_TILES, PALACE_BASKET_FILE, PALACE_PICTURE_SCALE,
  PICTURE_COLOURS, PICTURE_TILE_BYTES, SWORD_COLUMNS,
} from './palace-picture-source.constants';

const asFile = (name: string, picture: ImageBuffer): SpriteBuffer =>
  ({ name: `${name}.png`, bytes: new Uint8Array(picture.scale(PALACE_PICTURE_SCALE).toPngBuffer()) });

const coloursAt = (rom: GbaRomReader, address: number): number[] =>
  Array.from({ length: PICTURE_COLOURS }, (_, at) => rom.romWord(address + at * 2));

const swordFiles = (rom: GbaRomReader): SpriteBuffer[] => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(MENU_SWORD_SHEET)).data;
  const tiles = MENU_SWORD_TILES.map((tile) => decodeGbaPacked4bppTile(sheet, tile * PICTURE_TILE_BYTES));
  return Object.entries(MENU_SWORD_COLOURS).map(([name, address]) =>
    asFile(name, clearOutside(paintTiles(tiles, SWORD_COLUMNS, coloursAt(rom, address)))));
};

const basketFiles = (rom: GbaRomReader): SpriteBuffer[] => {
  const { colours, pictures } = extractBasketPanel(rom);
  const row = Array.from({ length: PICTURE_COLOURS }, (_, at) => colours.readUInt16LE(at * 2));
  return pictures.map((picture, at) => {
    const tiles = decode4bppTileset(picture, picture.length / PICTURE_TILE_BYTES);
    return asFile(`${PALACE_BASKET_FILE}-${at + 1}`, clearOutside(paintTiles(tiles, BASKET_COLUMNS, row)));
  });
};

const extractPalacePictures = (rom: GbaRomReader): SpriteBuffer[] => [...swordFiles(rom), ...basketFiles(rom)];

export { extractPalacePictures };
