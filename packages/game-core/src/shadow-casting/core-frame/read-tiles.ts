/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import type { AreaTiles } from '../area-tiles';
import { HEADER } from './core-frame.constants';
import { tilesAt } from './tiles-at';

const readTiles = (header: Int32Array): AreaTiles | null => callWhenRunning<AreaTiles | null>(null, (mod) => {
  const tiles = mod.ccall('WasmLightSceneTiles', 'number', [], []);
  if (!tiles) return null;
  return tilesAt(mod.HEAPU8, header, {
    tiles, withoutShadows: () => mod.ccall('WasmLightTilesWithoutShadows', 'number', [], []),
    corrected: () => mod.ccall('WasmLightTilesCorrected', 'number', [], []),
    vram: header[HEADER.vram] ?? 0, cgram: header[HEADER.cgram] ?? 0, isBig: (header[HEADER.isBig] ?? 0) !== 0,
  });
});

export { readTiles };
