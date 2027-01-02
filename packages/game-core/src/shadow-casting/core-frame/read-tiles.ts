/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import type { AreaTiles } from '../area-tiles';
import { heldTiles } from './held-tiles';

const readTiles = (header: Int32Array): AreaTiles | null =>
  callWhenRunning<AreaTiles | null>(null, (mod) => heldTiles({ call: (name) => mod.ccall(name, 'number', [], []), bytes: () => mod.HEAPU8 }, header));

export { readTiles };
