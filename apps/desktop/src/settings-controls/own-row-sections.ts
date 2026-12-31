/* @layer renderer-app @kind logic */
import type { SectionDef, SettingItemDef } from '@drizztdourden08/brock-react';
import { rowWithSearchWords } from '@app/search-words';
import { OWN_ROW_KEYS, OWN_ROW_PREFIXES } from './own-row-sections.constants';

const drawsOwnRow = (key: string): boolean => OWN_ROW_KEYS.has(key) || OWN_ROW_PREFIXES.some((prefix) => key.startsWith(prefix));

const ownRow = (item: SettingItemDef): SettingItemDef => (drawsOwnRow(item.key) ? { ...item, chrome: false } : item);

const finishedRow = (item: SettingItemDef): SettingItemDef => rowWithSearchWords(ownRow(item));

const marked = new WeakMap<SectionDef, SectionDef>();

const markSection = (section: SectionDef): SectionDef => ({
  ...section,
  ...(section.items ? { items: section.items.map(finishedRow) } : {}),
  ...(section.subsections ? { subsections: section.subsections.map((sub) => ({ ...sub, items: sub.items.map(finishedRow) })) } : {}),
});

const markedSection = (section: SectionDef): SectionDef => {
  const known = marked.get(section);
  if (known !== undefined) return known;
  const next = markSection(section);
  marked.set(section, next);
  return next;
};

const withOwnRows = (sections: SectionDef[]): SectionDef[] => sections.map(markedSection);

export { withOwnRows };
