/* @layer bridge-wasm @kind logic */
import { compressStrings, encodableTemplates, RANDOMIZER_MSG_BASE, randomizerTemplateTexts } from '@rotp/asset-extraction';
import { JAPANESE_CODE } from '../../dialog/active-alphabet/active-alphabet.constants';
import type { ActiveDialogue } from '../active-dialogue.type';

const baseChunksOf = (dialogue: ActiveDialogue): Uint8Array[] | null => {
  const { code, lineChunks } = dialogue;
  if (lineChunks.length < RANDOMIZER_MSG_BASE) return null;
  const templates = encodableTemplates(randomizerTemplateTexts(code), code);
  const baked = lineChunks.length - RANDOMIZER_MSG_BASE;
  if (baked >= templates.length) return lineChunks;
  if (code === JAPANESE_CODE) return null;
  return [...lineChunks, ...compressStrings(templates.slice(baked), code)];
};

export { baseChunksOf };
