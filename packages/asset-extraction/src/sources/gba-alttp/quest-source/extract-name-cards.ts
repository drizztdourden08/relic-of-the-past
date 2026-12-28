/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { messageTextIndex } from './message-text-index';
import { NAME_CARD_COUNT, NAME_CARD_TABLE, NO_MESSAGE } from './quest-source.constants';

const extractNameCards = (rom: GbaRomReader): number[] => Array.from({ length: NAME_CARD_COUNT }, (_, palace) => {
  const code = rom.romWord(NAME_CARD_TABLE + palace * 2);
  return code === NO_MESSAGE ? NO_MESSAGE : messageTextIndex(code);
});

export { extractNameCards };
