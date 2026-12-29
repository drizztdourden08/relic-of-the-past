/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { messageTextIndex } from './message-text-index';
import {
  RIDDLE_CATCH_END, RIDDLE_CATCH_TABLE, RIDDLE_COUNT, RIDDLE_PROMPT_TABLE, RIDDLE_TEXT_TABLE,
} from './quest-source.constants';
import type { GbaRiddleQuest } from './quest-source.type';

const riddles = <T>(read: (riddle: number) => T): T[] => Array.from({ length: RIDDLE_COUNT }, (_, riddle) => read(riddle));

const extractRiddleQuest = (rom: GbaRomReader): GbaRiddleQuest => {
  if (rom.romByte(RIDDLE_CATCH_TABLE + RIDDLE_COUNT) !== RIDDLE_CATCH_END) {
    throw new Error('The riddle answer table does not end after its last answer');
  }
  return {
    riddleTexts: riddles(riddle => messageTextIndex(rom.romWord(RIDDLE_TEXT_TABLE + (riddle + 1) * 2))),
    catchTypes: riddles(riddle => rom.romByte(RIDDLE_CATCH_TABLE + riddle)),
    promptTexts: riddles(riddle => messageTextIndex(rom.romWord(RIDDLE_PROMPT_TABLE + riddle * 2))),
  };
};

export { extractRiddleQuest };
