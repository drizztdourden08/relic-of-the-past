/* @layer bridge-wasm @kind barrel */
export { readU8 } from './read-u8';
export { readU8OrZero } from './read-u8-or-zero';
export { readU16 } from './read-u16';
export { callWhenRunning } from './call-when-running';
export { decodeCountPrefixed } from './decode-count-prefixed';
export { decodeTable } from './decode-table';
export { decodeGatedTable } from './decode-gated-table';
export { callPtr } from './call-ptr';
export { numberCall } from './number-call';
export { voidCall } from './void-call';
export { pushBytes } from './push-bytes';
export { pushJapaneseGraphics } from './japanese-graphics';
export { pushJapaneseLayout } from './japanese-layout';
export { pushLanguageScreens } from './language-screens';
export type { TableLayout, CallArgs } from './wasm-call.type';
