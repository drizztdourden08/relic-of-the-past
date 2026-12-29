/* @layer bridge-wasm @kind logic */
import { wasmHostMapSetWanted } from '../bridge/host-menu';
import { hostMenuState } from './host-menu-state';

const setMapWanted = (on: boolean): void => {
  hostMenuState.wantedMap = on;
  wasmHostMapSetWanted(on);
};

export { setMapWanted };
