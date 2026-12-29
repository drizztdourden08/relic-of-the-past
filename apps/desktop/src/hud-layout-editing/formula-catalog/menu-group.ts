/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { HUD_CONTROL_VARIABLES, HUD_ENTRY_VARIABLES, HUD_MENU_VARIABLES, hudChoiceVariables } from '@rotp/hud';
import type { FormulaGroup } from './formula-catalog.type';

const menuGroup = (extraNames: readonly string[]): readonly FormulaGroup[] => {
  const all = [...hudChoiceVariables(extraNames), ...HUD_ENTRY_VARIABLES, ...HUD_MENU_VARIABLES, ...HUD_CONTROL_VARIABLES];
  const items = all
    .filter(({ name }, at) => extraNames.includes(name) && all.findIndex((one) => one.name === name) === at)
    .map(({ name, note }) => ({ name, note }));
  return items.length === 0 ? [] : [{ title: msg('hud-editing:catalog.group.menu'), items }];
};

export { menuGroup };
