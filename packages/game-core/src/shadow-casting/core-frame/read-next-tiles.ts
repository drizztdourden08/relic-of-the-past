/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import type { AreaTiles } from '../area-tiles';
import { NEXT_LAND, NEXT_LAND_WORDS } from './core-frame.constants';
import { tilesAt } from './tiles-at';

const readNextTiles = (header: Int32Array, area: number): AreaTiles | null => callWhenRunning<AreaTiles | null>(null, (mod) => {
  const pointer = mod.ccall('WasmNextLandTiles', 'number', ['number'], [area]);
  if (!pointer) return null;
  const record = new Int32Array(mod.HEAPU8.buffer, mod.HEAPU8.byteOffset + pointer, NEXT_LAND_WORDS);
  const at = (name: keyof typeof NEXT_LAND): number => record[NEXT_LAND[name]] ?? 0;
  return tilesAt(mod.HEAPU8, header, { tiles: at('tiles'), withoutShadows: () => at('withoutShadows'), corrected: () => at('corrected'), vram: at('vram'), cgram: at('cgram'), isBig: at('isBig') !== 0 });
});

export { readNextTiles };
