/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { drawableLines, ENGLISH_VOICE, fillLines } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { GIVER_TEXTS } from './giver-texts/giver-texts.constants';
import type { GiverQuestion, GiverSpeech, GiverTextKey } from './giver-texts/giver-texts.type';

const isQuestion = (text: GiverSpeech | GiverQuestion): text is GiverQuestion => 'ask' in text;

const giverLineOf = (says: GiverTextKey, item: string, voice: ReceiptVoice = ENGLISH_VOICE): ReceiptLine => {
  const text = GIVER_TEXTS[voice.language][says];
  if (!isQuestion(text)) return { speech: text.map((page) => fillLines(page, { item }, voice)) };
  const { ask, prompt, yes, no } = text;
  return { ask: fillLines(ask, { item }, voice), prompt: drawableLines(prompt, voice), yes, no };
};

export { giverLineOf };
