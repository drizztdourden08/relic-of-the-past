/* @layer renderer-components @kind logic */
import { glyphReaderFor } from '@rotp/languages';
import type { GlyphReader, LanguageSetSummary, PackLanguage } from '@rotp/languages';
import { loadSetFont } from '@app/language-editor/behavior/load-set-font';
import type { PackReaders } from '../pack-cells.type';
import { packBasesOf } from './pack-bases-of';

const readerOf = async (language: PackLanguage, sets: LanguageSetSummary[]): Promise<GlyphReader | null> => {
  const { key, family } = language;
  const own = glyphReaderFor(family ?? key, null);
  if (own !== null) return own;
  for (const base of packBasesOf(language, sets)) {
    const font = await loadSetFont(base);
    const reader = glyphReaderFor(base, font?.metrics ?? null);
    if (reader !== null) return reader;
  }
  return null;
};

const readPackReaders = async (languages: PackLanguage[], sets: LanguageSetSummary[]): Promise<PackReaders> => {
  const found = await Promise.all(languages.map(async (language) => ({
    key: language.key,
    reader: await readerOf(language, sets),
  })));
  return Object.fromEntries(found.flatMap(({ key, reader }) => (reader === null ? [] : [[key, reader]])));
};

export { readPackReaders };
