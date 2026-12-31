/* @layer bridge-wasm @kind logic */
import { sessionPool } from '@rotp/game-core';
import type { ReceiptLine } from '@rotp/game-core';
import { composeModLines } from './compose-mod-lines';

const setModLines = (lines: readonly ReceiptLine[]): void => {
  sessionPool.modLines = [...lines];
  composeModLines();
};

export { setModLines };
