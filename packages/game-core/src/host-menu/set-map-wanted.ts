/* @layer bridge-wasm @kind logic */
import { wasmHostMapSetWanted } from '../bridge/host-menu';
import type { WantedMaps } from '../bridge/host-menu';
import { hostMenuState } from './host-menu-state';

const setMapWanted = (maps: WantedMaps): void => {
  hostMenuState.wantedMaps = maps;
  wasmHostMapSetWanted(maps);
};

export { setMapWanted };
