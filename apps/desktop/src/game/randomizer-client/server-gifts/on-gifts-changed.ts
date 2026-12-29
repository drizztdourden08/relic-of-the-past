/* @layer bridge-wasm @kind logic */
import { serverGiftsState } from './server-gifts-state';

const onGiftsChanged = (listener: () => void): (() => void) => {
  serverGiftsState.listeners.add(listener);
  return () => serverGiftsState.listeners.delete(listener);
};

export { onGiftsChanged };
