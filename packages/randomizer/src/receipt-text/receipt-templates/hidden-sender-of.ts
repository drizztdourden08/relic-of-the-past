/* @layer shared-game @kind logic */
import { ENGLISH_VOICE } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { PLAYER_SLOT } from './hidden-sender-of.constants';

const hiddenSenderOf = (voice: ReceiptVoice = ENGLISH_VOICE): string => {
  const { anotherPlayer, online } = voice.texts.arrivals;
  const opensLine = online.every((line) => line.startsWith(PLAYER_SLOT));
  return opensLine ? anotherPlayer.charAt(0).toLocaleUpperCase() + anotherPlayer.slice(1) : anotherPlayer;
};

export { hiddenSenderOf };
