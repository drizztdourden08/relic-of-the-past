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

const riddleLines = (language: RiddleLanguage): readonly string[] => {
  const texts = RIDDLE_TEXTS[language];
  const lines = texts === undefined ? Array.from({ length: CARTRIDGE_RIDDLE_LINES }, () => '') : inCartridgeOrder(texts);
  return [...lines, ...RIDDLE_RUPEE_LINES[language]];
};

export { riddleLines };
