/* @layer bridge-wasm @kind logic */
import {
  CAST_ANY_PLACE, CAST_ANY_SUBTYPE, CAST_KIND_CODES, CAST_WHERE, ICON_CELLS_AT, ICON_COLORS_AT, PALETTE_FOLLOWS_GAME, SPRITE_TABLE_BYTES,
  SPRITE_TABLE_MAGIC, SPRITE_TABLE_VERSION, STREAMED_NOT_IN_SCENES,
} from './sprite-replace.constants';
import type {
  SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTableIcon, SpriteTablePalette, SpriteTableStreamed,
} from './sprite-replace.type';

const whereOf = (cast: SpriteTableCast): number => {
  if (cast.place === undefined) return CAST_WHERE.any;
  return cast.place.indoors ? CAST_WHERE.indoors : CAST_WHERE.overworld;
};

const writeCast = (view: DataView, at: number, cast: SpriteTableCast): void => {
  view.setUint8(at, CAST_KIND_CODES[cast.kind]);
  view.setUint8(at + 1, cast.id);
  view.setUint16(at + 2, cast.target, true);
  view.setUint8(at + 4, cast.subtype ?? CAST_ANY_SUBTYPE);
  view.setUint8(at + 5, whereOf(cast));
  view.setUint16(at + 6, cast.place?.index ?? CAST_ANY_PLACE, true);
};

const writeCell = (bytes: Uint8Array, at: number, cell: SpriteTableCell): void => {
  new DataView(bytes.buffer).setUint16(at, cell.target, true);
  bytes[at + 2] = cell.sheet;
  bytes[at + 3] = cell.tile;
  bytes.set(cell.pixels, at + 4);
};

const writeStreamed = (bytes: Uint8Array, at: number, { target, shown, pixels, notInScenes }: SpriteTableStreamed): void => {
  const view = new DataView(bytes.buffer);
  view.setUint16(at, target, true);
  view.setUint16(at + 2, notInScenes ? STREAMED_NOT_IN_SCENES : 0, true);
  bytes.set(shown, at + 4);
  bytes.set(pixels, at + 4 + SPRITE_TABLE_BYTES.cellPixels);
};

const writePalette = (view: DataView, at: number, palette: SpriteTablePalette): void => {
  view.setUint16(at, palette.target, true);
  view.setUint8(at + 2, palette.row);
  view.setUint8(at + 3, palette.followsGame ? PALETTE_FOLLOWS_GAME : 0);
  palette.colors.forEach((color, i) => view.setUint16(at + 6 + i * 2, color, true));
};

const writeIcon = (bytes: Uint8Array, at: number, { words, colors, cells }: SpriteTableIcon): void => {
  const view = new DataView(bytes.buffer);
  words.forEach((word, i) => view.setUint16(at + i * 2, word, true));
  colors.forEach((color, i) => view.setUint16(at + ICON_COLORS_AT + 2 + i * 2, color, true));
  cells.forEach((pixels, i) => bytes.set(pixels, at + ICON_CELLS_AT + i * SPRITE_TABLE_BYTES.cellPixels));
};

const targetCountOf = (table: SpriteTable): number =>
  [...table.casts, ...table.cells, ...table.streamed, ...table.palettes].reduce((most, row) => Math.max(most, row.target + 1), 0);

const cellOrder = (a: SpriteTableCell, b: SpriteTableCell): number => a.sheet - b.sheet || a.tile - b.tile;

const layoutOf = (table: SpriteTable) => {
  const { header, cast, cell, streamed, palette, icon } = SPRITE_TABLE_BYTES;
  const cellsAt = header + table.casts.length * cast;
  const streamedAt = cellsAt + table.cells.length * cell;
  const palettesAt = streamedAt + table.streamed.length * streamed;
  const iconsAt = palettesAt + table.palettes.length * palette;
  return { castsAt: header, cellsAt, streamedAt, palettesAt, iconsAt, size: iconsAt + table.icons.length * icon };
};

const writeHeader = (view: DataView, table: SpriteTable): void => {
  view.setUint32(0, SPRITE_TABLE_MAGIC, true);
  view.setUint8(4, SPRITE_TABLE_VERSION);
  const counts = [table.casts, table.cells, table.streamed, table.palettes, table.icons].map((rows) => rows.length);
  [targetCountOf(table), ...counts].forEach((count, i) => view.setUint16(6 + i * 2, count, true));
};

const encodeSpriteTable = (table: SpriteTable): Uint8Array => {
  const { cast, cell, streamed, palette, icon } = SPRITE_TABLE_BYTES;
  const cells = [...table.cells].sort(cellOrder);
  const shown = [...table.streamed].sort((a, b) => a.target - b.target);
  const { castsAt, cellsAt, streamedAt, palettesAt, iconsAt, size } = layoutOf(table);
  const bytes = new Uint8Array(size);
  const view = new DataView(bytes.buffer);
  writeHeader(view, table);
  table.casts.forEach((row, i) => writeCast(view, castsAt + i * cast, row));
  cells.forEach((row, i) => writeCell(bytes, cellsAt + i * cell, row));
  shown.forEach((row, i) => writeStreamed(bytes, streamedAt + i * streamed, row));
  table.palettes.forEach((row, i) => writePalette(view, palettesAt + i * palette, row));
  table.icons.forEach((row, i) => writeIcon(bytes, iconsAt + i * icon, row));
  return bytes;
};

export { encodeSpriteTable };
