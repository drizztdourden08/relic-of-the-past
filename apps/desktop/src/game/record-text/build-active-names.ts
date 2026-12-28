/* @layer renderer-app @kind logic */
import { layerNames, nameCatalog, sameLanguage } from '@rotp/languages';
import type { LanguageSet, LayerSet, NameEntry } from '@rotp/languages';
import { NO_NAMES } from './active-names.constants';
import { notedNameOf } from './noted-name-of';
import { recordKey } from './record-key';
import type { ActiveNames, ActiveNamesInput, OriginalTextOf } from './record-text.type';
import { withNotedNames } from './with-noted-names';

const renamedText = (entry: NameEntry): string | null => {
  const top = entry.layers[0];
  if (!top || (top.source.from !== 'pack' && top.source.from !== 'set')) return null;
  const text = top.value.base.trim();
  return text === '' || text === entry.baseline?.base ? null : text;
};

const layerSetOf = (base: string, set: LanguageSet | null): LayerSet => (
  set && sameLanguage(base, set.base) ? { id: set.id, base, nameVariables: set.nameVariables } : { base, nameVariables: undefined }
);

const originalWordsOf = ({ declaration, baseline }: NameEntry, originalOf: OriginalTextOf): string[] => [
  declaration.label,
  ...(baseline ? [baseline.base] : []),
  ...declaration.records.flatMap(({ kind, id }) => {
    const text = kind === 'item' || kind === 'place' ? originalOf(kind, id) : undefined;
    return text === undefined ? [] : [notedNameOf(text).head];
  }),
];

const buildActiveNames = ({ locale, set, packs, originalOf }: ActiveNamesInput): ActiveNames => {
  if (packs.length === 0) return NO_NAMES;
  const base = locale.toLowerCase().split('-')[0] ?? locale;
  const index = layerNames({ catalog: nameCatalog.all(), set: layerSetOf(base, set), packs });

  const names = new Map<string, string>();
  const words = new Map<string, string>();
  for (const entry of index.values()) {
    const text = renamedText(entry);
    if (text === null) continue;
    for (const { kind, id } of entry.declaration.records) names.set(recordKey(kind, id), text);
    for (const word of originalWordsOf(entry, originalOf)) if (word !== '') words.set(word.toLowerCase(), text);
  }
  return withNotedNames(names, words, originalOf);
};

export { buildActiveNames };
