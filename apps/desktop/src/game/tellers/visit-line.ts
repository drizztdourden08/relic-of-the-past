/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { appendSessionReceiptMessage, releaseSessionReceiptMessage } from '../session-dialogue';
import { tellerOrder } from './teller-order';
import { tellersState } from './tellers-state';

const visitLine = {
  say: (line: ReceiptLine, gazes = false): void => {
    const message = appendSessionReceiptMessage(line);
    if (message === null) {
      tellerOrder.ends(false);
      return;
    }
    tellersState.visit?.lines.push(message);
    tellerOrder.says(message, gazes);
  },
  forget: (): void => {
    tellersState.visit?.lines.forEach(releaseSessionReceiptMessage);
    tellersState.visit = null;
  },
};

export { visitLine };
