/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { HEADER, HEADER_WORDS } from './core-frame.constants';
import type { CoreReader } from './core-frame.type';
import { heldTiles } from './held-tiles';

const tilesOfCore = (core: CoreReader): AreaTiles | null => {
  const pointer = core.call('WasmLightSceneFrame');
  if (!pointer) return null;
  const { buffer, byteOffset } = core.bytes(), header = new Int32Array(buffer, byteOffset + pointer, HEADER_WORDS).slice();
  return (header[HEADER.area] ?? -1) < 0 ? null : heldTiles(core, header);
};

export { tilesOfCore };
