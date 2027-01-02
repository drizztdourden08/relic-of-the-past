/* @layer shared-asset-extraction @kind logic */
import { CARTRIDGE_RIDDLE_LINES, RIDDLE_TEXTS } from './riddle-lines.constants';
import type { RiddleLanguage, RiddleTexts } from './riddle-lines.type';
import { RIDDLE_RUPEE_LINES } from './riddle-rupee-lines.constants';

const inCartridgeOrder = (texts: RiddleTexts): readonly string[] => [
  texts.closed, texts.offer, texts.declined, texts.accepted, texts.explain,
  ...[texts.right, texts.carving, texts.lastRight].map((line) => texts.ask + line),
  texts.done, texts.ask + texts.wrong, texts.learned,
  ...texts.riddles,
  ...texts.catches.map((line) => line + texts.choice),
];

const plainLast = (last: string): string => last.split('[Waitkey]')[0] ?? last;

const riddleLines = (language: RiddleLanguage): readonly string[] => {
  const texts = RIDDLE_TEXTS[language];
  const lines = texts === undefined ? Array.from({ length: CARTRIDGE_RIDDLE_LINES }, () => '') : inCartridgeOrder(texts);
  const [last, noMore] = RIDDLE_RUPEE_LINES[language];
  return [...lines, last, noMore, plainLast(last)];
};

export { riddleLines };
