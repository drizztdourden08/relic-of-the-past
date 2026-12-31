/* @layer bridge-wasm @kind logic */
import {
  CAST_ANY_PLACE, CAST_KIND_CODES, COLOR_MAX, FIRST_PAGE_SHEET, FIRST_PAGE_TILES, ICON_WORDS, PALETTE_ROW_COLORS, PALETTE_ROWS, PERSON_SHEET,
  SHEET_SLOT_TILES, SPRITE_TABLE_BYTES, SPRITE_TABLE_LIMITS,
} from './sprite-replace.constants';
import type {
  SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTableIcon, SpriteTablePalette, SpriteTableProblem, SpriteTableStreamed,
} from './sprite-replace.type';

const isIndex = (value: number, limit: number): boolean => Number.isInteger(value) && value >= 0 && value < limit;

const isCast = (cast: SpriteTableCast): boolean =>
  cast.kind in CAST_KIND_CODES
  && isIndex(cast.id, 256)
  && isIndex(cast.subtype ?? 0, 255)
  && isIndex(cast.place?.index ?? 0, CAST_ANY_PLACE + 1);

const isCell = (cell: SpriteTableCell): boolean => {
  const tiles = cell.sheet === FIRST_PAGE_SHEET || cell.sheet === PERSON_SHEET ? FIRST_PAGE_TILES : SHEET_SLOT_TILES;
  return isIndex(cell.sheet, 256) && isIndex(cell.tile, tiles) && cell.pixels.length === SPRITE_TABLE_BYTES.cellPixels;
};

const isStreamed = ({ shown, pixels }: SpriteTableStreamed): boolean =>
  shown.length === SPRITE_TABLE_BYTES.cellPixels && pixels.length === SPRITE_TABLE_BYTES.cellPixels;

const isColorRow = (colors: readonly number[]): boolean =>
  colors.length === PALETTE_ROW_COLORS && colors.every((color) => isIndex(color, COLOR_MAX + 1));

const isPalette = (palette: SpriteTablePalette): boolean => isIndex(palette.row, PALETTE_ROWS) && isColorRow(palette.colors);

const isIcon = ({ words, colors, cells }: SpriteTableIcon): boolean =>
  words.length === ICON_WORDS
  && isColorRow(colors)
  && cells.length === ICON_WORDS
  && cells.every((pixels) => pixels.length === SPRITE_TABLE_BYTES.cellPixels);

const sizeProblem = (table: SpriteTable): SpriteTableProblem | null => {
  if (table.casts.length > SPRITE_TABLE_LIMITS.casts) return 'too-many-casts';
  if (table.cells.length > SPRITE_TABLE_LIMITS.cells) return 'too-many-cells';
  if (table.streamed.length > SPRITE_TABLE_LIMITS.streamed) return 'too-many-streamed';
  if (table.palettes.length > SPRITE_TABLE_LIMITS.palettes) return 'too-many-palettes';
  if (table.icons.length > SPRITE_TABLE_LIMITS.icons) return 'too-many-icons';
  const targets = [...table.casts, ...table.cells, ...table.streamed, ...table.palettes].map((row) => row.target);
  return targets.every((target) => isIndex(target, SPRITE_TABLE_LIMITS.targets)) ? null : 'too-many-targets';
};

const spriteTableProblem = (table: SpriteTable): SpriteTableProblem | null => {
  const size = sizeProblem(table);
  if (size !== null) return size;
  if (!table.casts.every(isCast)) return 'bad-cast';
  if (!table.cells.every(isCell)) return 'bad-cell';
  if (!table.streamed.every(isStreamed)) return 'bad-streamed';
  if (!table.palettes.every(isPalette)) return 'bad-palette';
  return table.icons.every(isIcon) ? null : 'bad-icon';
};

export { spriteTableProblem };
