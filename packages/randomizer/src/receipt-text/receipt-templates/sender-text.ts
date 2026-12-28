/* @layer shared-game @kind logic */
import { playerText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';

const senderText = (sender: string | undefined, voice: ReceiptVoice): string => {
  const { anotherPlayer, anotherSender } = voice.texts.arrivals;
  const text = playerText(sender, voice);
  return text === anotherPlayer ? anotherSender : text;
};

export { senderText };
