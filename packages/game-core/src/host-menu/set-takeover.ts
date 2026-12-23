/* @layer bridge-wasm @kind logic */
import { wasmHostMenuSetTakeover, wasmHostMenuShowPlayer } from '../bridge/host-menu';
import { hostMenuState } from './host-menu-state';
import { pushItem } from './push-item';

const setTakeover = (on: boolean): void => {
  hostMenuState.wantedTakeover = on;
  wasmHostMenuSetTakeover(on);
  if (!on) return;
  wasmHostMenuShowPlayer(hostMenuState.wantedPlayer);
  pushItem(hostMenuState.wantedItem);
};

export { setTakeover };
