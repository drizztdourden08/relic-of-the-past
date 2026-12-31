/* @layer renderer-app @kind logic */
import { modText } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';
import { modPageId } from '../run/mod-page-id';
import { runModAction } from '../run/run-mod-action';
import type { ActionParts } from './actions-of-mod.type';
import { iconOfMod } from './icon-of-mod';

const actionsOfMod = (mod: FoundMod, language: string): ActionParts => {
  const { id: modId, manifest: { name, adds }, texts } = mod;
  const all = adds.actions.map((action) => ({
    places: action.in,
    id: `${modPageId(modId, 'do')}-${action.id}`,
    label: modText(texts, language, action.label),
    description: action.description === undefined ? undefined : modText(texts, language, action.description),
    icon: iconOfMod(action.icon),
    run: () => runModAction(mod, action),
  }));
  return {
    commands: all.map(({ id, label, icon, run }) => ({ id, label, icon, group: name, run })),
    searchActions: all.map(({ id, label, description, run }) => ({ id, label, description, group: name, keywords: [name], run })),
    menu: all.filter(({ places }) => places.includes('menu')).map(({ id, label, description, icon }) => ({ key: id, label, description, icon, command: id })),
    titleBarActions: all.filter(({ places }) => places.includes('title-bar')).map(({ id, label, icon, run }) => ({ id, label, icon, onSelect: run })),
  };
};

export { actionsOfMod };
