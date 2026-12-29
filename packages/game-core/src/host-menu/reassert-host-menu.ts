/* @layer bridge-wasm @kind logic */
import { wasmHostMapSetWanted, wasmHostMenuSetTakeover, wasmHostMenuShowPlayer } from '../bridge/host-menu';
import { hostMenuState } from './host-menu-state';
import { pushItem } from './push-item';

const reassertHostMenu = (): void => {
  wasmHostMenuSetTakeover(hostMenuState.wantedTakeover);
  wasmHostMenuShowPlayer(hostMenuState.wantedPlayer);
  wasmHostMapSetWanted(hostMenuState.wantedMaps);
  if (hostMenuState.wantedTakeover) pushItem(hostMenuState.wantedItem);
};

export { reassertHostMenu };
