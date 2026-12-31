/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { HEADER } from './core-frame.constants';
import type { CoreReader } from './core-frame.type';
import { tilesAt } from './tiles-at';

const heldTiles = ({ call, bytes }: CoreReader, header: Int32Array): AreaTiles | null => {
  const tiles = call('WasmLightSceneTiles');
  if (!tiles) return null;
  return tilesAt(bytes(), header, {
    tiles, withoutShadows: () => call('WasmLightTilesWithoutShadows'), corrected: () => call('WasmLightTilesCorrected'),
    vram: header[HEADER.vram] ?? 0, cgram: header[HEADER.cgram] ?? 0, isBig: (header[HEADER.isBig] ?? 0) !== 0,
  });
};

export { heldTiles };
