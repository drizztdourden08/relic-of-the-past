/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { ENGLISH_VOICE, fillLine } from '../receipt-voice';

const renderFromServer = (item: string): string =>
  fillLine(ENGLISH_VOICE.texts.arrivals.fromServer, { item: primary(item) }, ENGLISH_VOICE);

export { renderFromServer };
