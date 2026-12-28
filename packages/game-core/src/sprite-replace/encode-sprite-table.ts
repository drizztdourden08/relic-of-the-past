/* @layer bridge-wasm @kind logic */
import {
  CAST_ANY_PLACE, CAST_ANY_SUBTYPE, CAST_KIND_CODES, CAST_WHERE, ICON_CELLS_AT, ICON_COLORS_AT, PALETTE_FOLLOWS_GAME, SPRITE_TABLE_BYTES,
  SPRITE_TABLE_MAGIC, SPRITE_TABLE_VERSION,
} from './sprite-replace.constants';
import type { SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTableIcon, SpriteTablePalette } from './sprite-replace.type';

const whereOf = (cast: SpriteTableCast): number => {
  if (cast.place === undefined) return CAST_WHERE.any;
  return cast.place.indoors ? CAST_WHERE.indoors : CAST_WHERE.overworld;
};

const writeCast = (view: DataView, at: number, cast: SpriteTableCast): void => {
  view.setUint8(at, CAST_KIND_CODES[cast.kind]);
  view.setUint8(at + 1, cast.id);
  view.setUint8(at + 2, cast.target);
  view.setUint8(at + 3, cast.subtype ?? CAST_ANY_SUBTYPE);
  view.setUint8(at + 4, whereOf(cast));
  view.setUint16(at + 6, cast.place?.index ?? CAST_ANY_PLACE, true);
};

const writeCell = (bytes: Uint8Array, at: number, cell: SpriteTableCell): void => {
  bytes[at] = cell.sheet;
  bytes[at + 1] = cell.tile;
  bytes[at + 2] = cell.target;
  bytes.set(cell.pixels, at + 4);
};

const writePalette = (view: DataView, at: number, palette: SpriteTablePalette): void => {
  view.setUint8(at, palette.target);
  view.setUint8(at + 1, palette.row);
  view.setUint8(at + 2, palette.followsGame ? PALETTE_FOLLOWS_GAME : 0);
  palette.colors.forEach((color, i) => view.setUint16(at + 6 + i * 2, color, true));
};

const writeIcon = (bytes: Uint8Array, at: number, { words, colors, cells }: SpriteTableIcon): void => {
  const view = new DataView(bytes.buffer);
  words.forEach((word, i) => view.setUint16(at + i * 2, word, true));
  colors.forEach((color, i) => view.setUint16(at + ICON_COLORS_AT + 2 + i * 2, color, true));
  cells.forEach((pixels, i) => bytes.set(pixels, at + ICON_CELLS_AT + i * SPRITE_TABLE_BYTES.cellPixels));
};

const targetCountOf = (table: SpriteTable): number =>
  [...table.casts, ...table.cells, ...table.palettes].reduce((most, row) => Math.max(most, row.target + 1), 0);

const cellOrder = (a: SpriteTableCell, b: SpriteTableCell): number => a.sheet - b.sheet || a.tile - b.tile;

const encodeSpriteTable = (table: SpriteTable): Uint8Array => {
  const { header, cast, cell, palette, icon } = SPRITE_TABLE_BYTES;
  const cells = [...table.cells].sort(cellOrder);
  const cellsAt = header + table.casts.length * cast;
  const palettesAt = cellsAt + cells.length * cell;
  const iconsAt = palettesAt + table.palettes.length * palette;
  const bytes = new Uint8Array(iconsAt + table.icons.length * icon);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, SPRITE_TABLE_MAGIC, true);
  view.setUint8(4, SPRITE_TABLE_VERSION);
  view.setUint8(5, targetCountOf(table));
  view.setUint16(6, table.casts.length, true);
  view.setUint16(8, cells.length, true);
  view.setUint16(10, table.palettes.length, true);
  view.setUint16(12, table.icons.length, true);
  table.casts.forEach((row, i) => writeCast(view, header + i * cast, row));
  cells.forEach((row, i) => writeCell(bytes, cellsAt + i * cell, row));
  table.palettes.forEach((row, i) => writePalette(view, palettesAt + i * palette, row));
  table.icons.forEach((row, i) => writeIcon(bytes, iconsAt + i * icon, row));
  return bytes;
};

export { encodeSpriteTable };
