/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { secondary } from '../highlight-markup/secondary';
import { ENGLISH_VOICE, fillLine } from '../receipt-voice';

const renderOnline = (sender: string | undefined, itemName: string): string => {
  const { hidden, online } = ENGLISH_VOICE.texts.arrivals;
  const item = primary(itemName);
  return sender === undefined
    ? fillLine(hidden.online, { item }, ENGLISH_VOICE)
    : fillLine(online, { item, player: secondary(sender) }, ENGLISH_VOICE);
};

export { renderOnline };
