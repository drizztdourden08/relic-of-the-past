/* @layer renderer-app @kind logic */
import type { ScreenTree, SectionDef, TabDef } from '@drizztdourden08/brock-react';
import type { FoundMod, ModSetting } from '@rotp/mods';
import type { ModRow } from '../mod-rows.type';
import type { SettingRow } from './page-row.type';
import { sectionOfMod } from './section-of-mod';
import { SETTINGS_BUCKET } from './shell.constants';

const isSetting = (row: ModRow): row is SettingRow => row.kind === 'setting';

const sectionsFor = (rows: readonly SettingRow[], language: string): SectionDef[] => {
  const settingsOf = new Map<FoundMod, ModSetting[]>();
  rows.forEach(({ mod, setting }) => settingsOf.set(mod, [...(settingsOf.get(mod) ?? []), setting]));
  return [...settingsOf].map(([mod, settings]) => sectionOfMod(mod, settings, language));
};

const withModSettings = (tree: ScreenTree, rows: readonly ModRow[], language: string): ScreenTree => {
  const settings = rows.filter(isSetting);
  if (settings.length === 0) return tree;
  const grown = (tab: TabDef<object>): TabDef<object> => {
    const { sections } = tab;
    const more = sectionsFor(settings.filter(({ setting }) => `${SETTINGS_BUCKET}/${setting.page}` === tab.id), language);
    return sections === undefined || more.length === 0 ? tab : { ...tab, sections: (values) => [...sections(values), ...more] };
  };
  return { ...tree, tabs: tree.tabs.map(grown) };
};

export { withModSettings };
