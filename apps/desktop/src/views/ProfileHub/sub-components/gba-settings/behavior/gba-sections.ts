/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SectionDef, SettingItemDef } from '@drizztdourden08/brock-react';
import { GBA_GROUPS, gbaKeyOf } from '@rotp/features';
import type { GbaEntry, GbaGroup } from '@rotp/features';
import { gbaTextKey } from '@app/settings-controls/gba/gba-text-key';

const itemOf = (entry: GbaEntry): SettingItemDef => ({
  key: gbaKeyOf(entry),
  label: msg(gbaTextKey(`${entry.id}.label`)),
  description: msg(gbaTextKey(`${entry.id}.description`)),
});

const choiceKeysOf = ({ control }: GbaEntry): string[] => {
  if (control.kind === 'switch') return [];
  return control.of.map((name) => `${control.kind === 'tiers' ? 'tier' : 'choice'}.${name}`);
};

const matches = (entry: GbaEntry, search: string, t: I18n['t']): boolean => {
  const text = [`group.${entry.group}`, `${entry.id}.label`, `${entry.id}.description`, ...choiceKeysOf(entry)].map((name) => t(gbaTextKey(name))).join(' ').toLowerCase();
  return search.toLowerCase().split(/\s+/).every((word) => text.includes(word));
};

const sectionOf = (group: GbaGroup, entries: readonly GbaEntry[]): SectionDef => ({
  id: `gba-${group}`,
  title: msg(gbaTextKey(`group.${group}`)),
  items: entries.filter((entry) => entry.group === group).map(itemOf),
});

const gbaSections = (entries: readonly GbaEntry[], search: string, t: I18n['t']): SectionDef[] => {
  const found = entries.filter((entry) => matches(entry, search, t));
  return GBA_GROUPS.map((group) => sectionOf(group, found)).filter(({ items = [] }) => items.length > 0);
};

export { gbaSections };
