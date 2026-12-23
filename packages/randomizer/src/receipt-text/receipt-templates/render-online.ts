/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { secondary } from '../highlight-markup/secondary';
import { ENGLISH_VOICE, fillLine } from '../receipt-voice';

const renderOnline = (sender: string, item: string): string => fillLine(
  ENGLISH_VOICE.texts.arrivals.online, { player: secondary(sender), item: primary(item) }, ENGLISH_VOICE,
);

export { renderOnline };
