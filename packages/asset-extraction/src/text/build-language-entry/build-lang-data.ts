/* @layer shared-asset-extraction @kind logic */
import { packArrays } from '../../asset-builder/pack-arrays';
import { encodableTemplates, RANDOMIZER_MSG_BASE, randomizerTemplateTexts } from '../data/randomizer-templates';
import { compressStrings, encodeDictionary } from '../dialogue-encoder';
import { encodeLetterList } from '../letter-list';
import type { LangDataOptions } from './build-language-entry.type';
import { normalizeTexts } from './normalize-texts';

const buildLangData = (texts: string[], code: string, options: LangDataOptions = {}): Buffer => {
  const { glyphs, letters = [], templates = randomizerTemplateTexts(code) } = options;
  const vanilla = normalizeTexts(texts);
  if (vanilla.length !== RANDOMIZER_MSG_BASE) {
    throw new Error(`buildLangData: expected ${RANDOMIZER_MSG_BASE} vanilla dialogue lines for "${code}", got ${vanilla.length}`);
  }
  const all = [...vanilla, ...encodableTemplates(templates, code, glyphs)];
  const dictPacked = packArrays(encodeDictionary(code).map((d) => Buffer.from(d)));
  const dialoguePacked = packArrays(compressStrings(all, code, glyphs).map((c) => Buffer.from(c)));
  const parts = [dictPacked, dialoguePacked];
  if (letters.length > 0) parts.push(encodeLetterList(letters));
  return packArrays(parts);
};

export { buildLangData };
