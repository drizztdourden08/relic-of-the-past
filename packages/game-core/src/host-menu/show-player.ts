/* @layer bridge-wasm @kind logic */
import { wasmHostMenuShowPlayer } from '../bridge/host-menu';
import { hostMenuState } from './host-menu-state';

const showPlayer = (on: boolean): void => {
  hostMenuState.wantedPlayer = on;
  wasmHostMenuShowPlayer(on);
};

export { showPlayer };
