/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { devMemory } from './dev-memory';
import type { DevCore, TeleportReport } from './dev-tools.type';
import {
  AREA_MAP_RAM, AREA_MAP_ROW_BYTES, FLOOR_RAM, FLOOR_TILES, QUARTER_CELLS, QUARTER_PX,
} from './live-tiles.constants';
import type { LiveTiles } from './live-tiles.type';

const quarterStart = (offset: number): number => (offset >= QUARTER_PX ? QUARTER_CELLS : 0);

const readBlocks = (core: DevCore, col: number, row: number): Uint16Array => {
  const blocks = new Uint16Array(QUARTER_CELLS * QUARTER_CELLS);
  for (let line = 0; line < QUARTER_CELLS; line += 1) {
    const from = AREA_MAP_RAM + (row + line) * AREA_MAP_ROW_BYTES + col * Uint16Array.BYTES_PER_ELEMENT;
    const bytes = devMemory.readRange(core, 'ram', from, QUARTER_CELLS * Uint16Array.BYTES_PER_ELEMENT);
    blocks.set(new Uint16Array(bytes.buffer, bytes.byteOffset, QUARTER_CELLS), line * QUARTER_CELLS);
  }
  return blocks;
};

const readLiveTiles = (core: DevCore, { indoors, inArea }: TeleportReport): LiveTiles | null => {
  if (indoors) return { floors: FLOOR_RAM.map((from) => devMemory.readRange(core, 'ram', from, FLOOR_TILES)), blocks: null };
  const col = quarterStart(inArea.x);
  const row = quarterStart(inArea.y);
  const ptr = coreNumberCall(core, 'WasmDevLiveOverworldAttrGrid', col, row);
  return ptr === 0 ? null : { floors: [core.HEAPU8.slice(ptr, ptr + FLOOR_TILES)], blocks: readBlocks(core, col, row) };
};

export { readLiveTiles };
