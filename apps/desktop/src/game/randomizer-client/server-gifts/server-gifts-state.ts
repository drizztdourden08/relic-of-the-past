/* @layer bridge-wasm @kind logic */
import type { ServerGiftsState } from './server-gifts.type';

const serverGiftsState: ServerGiftsState = { slot: null, items: [], counted: 0, listeners: new Set() };

export { serverGiftsState };
