/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';
import { OFFER_BITS } from './file-select.constants';
import type { NewGamePage } from './file-select.type';

const wasmFileSelectShown = (page: NewGamePage): void => voidCall('WasmFileSelectShown', { argTypes: ['number'], args: [OFFER_BITS[page]] });

export { wasmFileSelectShown };
