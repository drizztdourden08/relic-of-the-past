/* @layer bridge-wasm @kind logic */
import { flyingTileDesignsOn } from '@rotp/features';
import type { FlyingTilesSettings } from '@rotp/features';
import { callIfExported } from '../live-settings/call-if-exported';
import type { EmscriptenModule } from '../types';
import { allowedFlyingTiles } from './allowed-flying-tiles';
import { flyingTileTable } from './flying-tile-table';

const pushFlyingTiles = (mod: EmscriptenModule, settings: FlyingTilesSettings): void => {
  if (!flyingTileDesignsOn(settings)) return;
  const table = flyingTileTable();
  callIfExported(() => mod.ccall('WasmSetFlyingTiles', 'number', ['array', 'number', 'number'], [table, table.length, allowedFlyingTiles(settings)]));
};

export { pushFlyingTiles };
