/* @layer bridge-wasm @kind logic */
import { kLanguages, usesNewFormat } from '@rotp/asset-extraction';
import { japaneseCharset, receiptLineTexts, sessionCharset } from '@rotp/game-core';
import { JAPANESE_CODE } from './session-dialogue.constants';
import type { ActiveDialogue, EmscriptenModule, ReceiptLine } from '@rotp/game-core';
import type { DialogueCharset } from '@rotp/game-data';

const charsetOf = (
  mod: EmscriptenModule, dialogue: ActiveDialogue, lines: readonly ReceiptLine[],
): DialogueCharset => {
  if (dialogue.code === JAPANESE_CODE) return japaneseCharset();
  const config = kLanguages[dialogue.code];
  if (config === undefined) throw new Error(`no encoder for language "${dialogue.code}"`);
  return sessionCharset(mod, config.alphabet, dialogue.fontWidths, {
    sheet: dialogue.fontSheet,
    texts: lines.flatMap((line) => [...receiptLineTexts(line)]),
    eu: usesNewFormat(dialogue.code),
    baked: dialogue.bakedLetters,
  });
};

export { charsetOf };
