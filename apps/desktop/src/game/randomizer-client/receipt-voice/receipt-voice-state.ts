/* @layer bridge-wasm @kind logic */
import type { ReceiptVoice } from '@rotp/randomizer';

const receiptVoiceState: { current: ReceiptVoice | undefined } = { current: undefined };

export { receiptVoiceState };
