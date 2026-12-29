/* @layer bridge-wasm @kind logic */
import type { MinigamePriceArm } from './minigame-arms.type';

const PRICE_BYTES = 8;

/** The layout of WasmSetMinigamePrices. A message id of -1 becomes 0xffff, which the core reads as none. */
const encodeMinigamePrices = (prices: readonly MinigamePriceArm[]): Uint8Array => {
  const bytes = new Uint8Array(prices.length * PRICE_BYTES);
  const view = new DataView(bytes.buffer);
  prices.forEach(({ kind, nativeId, amount, askMessageId, refuseMessageId }, at) => {
    const base = at * PRICE_BYTES;
    view.setUint8(base, kind);
    view.setUint8(base + 1, nativeId);
    view.setUint16(base + 2, amount, true);
    view.setInt16(base + 4, askMessageId, true);
    view.setInt16(base + 6, refuseMessageId, true);
  });
  return bytes;
};

export { encodeMinigamePrices };
