/* @layer bridge-wasm @kind logic */
import { hostMenuState } from './host-menu-state';

const wantedTakeover = (): boolean => hostMenuState.wantedTakeover;

export { wantedTakeover };
