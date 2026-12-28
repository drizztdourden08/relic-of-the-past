/* @layer shared-game @kind logic */
import { itemText } from '../receipt-voice';
import { GAMES_WITH_RECORDED_NAMES } from './foreign-name.constants';
import type { ReceiptVoice } from '../receipt-voice';

const foreignNameOf = (name: string | undefined, game: string | undefined, voice: ReceiptVoice): string => {
  const item = name?.trim() ?? '';
  if (GAMES_WITH_RECORDED_NAMES.has(game ?? '')) return itemText(item, voice);
  return voice.spell?.(item) ?? item;
};

export { foreignNameOf };
