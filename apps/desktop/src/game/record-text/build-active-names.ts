/* @layer renderer-app @kind logic */
import { layerNames, nameCatalog, sameLanguage } from '@rotp/languages';
import type { LanguageSet, LayerSet, NameEntry, PackNames } from '@rotp/languages';
import { NO_NAMES } from './active-names.constants';
import { recordKey } from './record-key';
import type { ActiveNames } from './record-text.type';

const renamedText = (entry: NameEntry): string | null => {
  const top = entry.layers[0];
  if (!top || (top.source.from !== 'pack' && top.source.from !== 'set')) return null;
  const text = top.value.base.trim();
  return text === '' || text === entry.baseline?.base ? null : text;
};

const layerSetOf = (base: string, set: LanguageSet | null): LayerSet => (
  set && sameLanguage(base, set.base) ? { id: set.id, base, nameVariables: set.nameVariables } : { base, nameVariables: undefined }
);

const buildActiveNames = (locale: string, set: LanguageSet | null, packs: PackNames[]): ActiveNames => {
  if (packs.length === 0) return NO_NAMES;
  const base = locale.toLowerCase().split('-')[0] ?? locale;
  const index = layerNames({ catalog: nameCatalog.all(), set: layerSetOf(base, set), packs });

  const names = new Map<string, string>();
  for (const entry of index.values()) {
    const text = renamedText(entry);
    if (text === null) continue;
    for (const { kind, id } of entry.declaration.records) names.set(recordKey(kind, id), text);
  }
  return names;
};

export { buildActiveNames };
