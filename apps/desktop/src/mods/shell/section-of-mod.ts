/* @layer renderer-app @kind logic */
import type { SectionDef, SettingControlDef, SettingItemDef } from '@drizztdourden08/brock-react';
import { modText } from '@rotp/mods';
import type { FoundMod, ModSetting } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { modHubId } from '../run/mod-hub-id';
import { setModSetting } from '../run/set-mod-setting';

const controlOf = ({ control }: ModSetting, text: (key: string) => string): SettingControlDef | undefined => {
  if (control.kind === 'switch') return undefined;
  if (control.kind === 'range') return control;
  return { kind: 'choice', options: control.options.map(({ value, label }) => ({ value, label: text(label) })) };
};

const itemOf = (setting: ModSetting, text: (key: string) => string): SettingItemDef => {
  const { key, label, description } = setting;
  const shared = { key, label: text(label), control: controlOf(setting, text) };
  return description === undefined ? { ...shared, noDescription: true } : { ...shared, description: text(description) };
};

const sectionOfMod = (mod: FoundMod, settings: readonly ModSetting[], language: string): SectionDef => {
  const text = (key: string): string => modText(mod.texts, language, key);
  return {
    id: modHubId(mod.id),
    title: mod.manifest.name,
    items: settings.map((setting) => itemOf(setting, text)),
    source: {
      get: (key) => useModsStore.getState().values[mod.id]?.[key],
      set: async (key, value) => {
        const setting = settings.find((one) => one.key === key);
        if (setting !== undefined) await setModSetting(mod.id, setting, value);
      },
      subscribe: (listener) => useModsStore.subscribe(listener),
    },
  };
};

export { sectionOfMod };
