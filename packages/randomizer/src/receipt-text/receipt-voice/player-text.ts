/* @layer shared-game @kind logic */
import { secondary } from '../highlight-markup/secondary';
import type { ReceiptVoice } from './receipt-voice.type';

const playerText = (player: string | undefined, voice: ReceiptVoice): string => {
  const { draws, spell, texts } = voice;
  const { anotherPlayer } = texts.arrivals;
  if (player === undefined) return anotherPlayer;
  const spelled = spell === undefined ? player : spell(player);
  return draws === undefined || (spelled !== '' && draws(spelled)) ? secondary(spelled) : anotherPlayer;
};

export { playerText };
