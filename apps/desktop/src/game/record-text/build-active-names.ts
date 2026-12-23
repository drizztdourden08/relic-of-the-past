/* @layer renderer-app @kind logic */
import { languageFamily, layerNames, nameCatalog } from '@rotp/languages';
import type { LanguageSet, NameEntry, PackNames } from '@rotp/languages';
import { NO_NAMES } from './active-names.constants';
import { recordKey } from './record-key';
import type { ActiveNames } from './record-text.type';

const renamedText = (entry: NameEntry): string | null => {
  const top = entry.layers[0];
  if (!top || (top.source.from !== 'pack' && top.source.from !== 'set')) return null;
  const text = top.value.base.trim();
  return text === '' || text === entry.baseline?.base ? null : text;
};

const buildActiveNames = (locale: string, set: LanguageSet | null, packs: PackNames[]): ActiveNames => {
  const base = locale.toLowerCase().split('-')[0] ?? locale;
  const family = languageFamily(base);
  if (family === null || packs.length === 0) return NO_NAMES;
  const ownRows = set && languageFamily(set.base) === family ? set.nameVariables : undefined;
  const index = layerNames({ catalog: nameCatalog.all(), set: { base, nameVariables: ownRows }, packs });

  const names = new Map<string, string>();
  for (const entry of index.values()) {
    const text = renamedText(entry);
    if (text === null) continue;
    for (const { kind, id } of entry.declaration.records) names.set(recordKey(kind, id), text);
  }
  return names;
};

export { buildActiveNames };
