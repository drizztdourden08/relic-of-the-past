/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { drawableLines, fillLines, fillText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import type { Question, Speech } from './spoken-line.type';

const isQuestion = (text: Speech | Question): text is Question => 'ask' in text;

const spokenLineOf = (text: Speech | Question, values: Readonly<Record<string, string>>, voice: ReceiptVoice): ReceiptLine => {
  if (!isQuestion(text)) return { speech: text.map((page) => fillLines(page, values, voice)) };
  const { ask, prompt, yes, no } = text;
  return { ask: fillLines(ask, values, voice), prompt: drawableLines(prompt, voice), yes: fillText(yes, values), no };
};

export { spokenLineOf };
