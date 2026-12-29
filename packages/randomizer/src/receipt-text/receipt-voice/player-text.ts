/* @layer shared-game @kind logic */
import { secondary } from '../highlight-markup/secondary';
import type { ReceiptVoice } from './receipt-voice.type';

const playerText = (player: string | undefined, { draws, spell }: ReceiptVoice): string | undefined => {
  if (player === undefined) return undefined;
  const spelled = spell === undefined ? player : spell(player);
  return draws === undefined || (spelled !== '' && draws(spelled)) ? secondary(spelled) : undefined;
};

export { playerText };
