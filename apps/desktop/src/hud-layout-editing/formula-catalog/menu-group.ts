/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { HUD_ENTRY_VARIABLES, HUD_MENU_VARIABLES } from '@rotp/hud';
import type { FormulaGroup } from './formula-catalog.type';

const menuGroup = (extraNames: readonly string[]): readonly FormulaGroup[] => {
  const items = [...HUD_ENTRY_VARIABLES, ...HUD_MENU_VARIABLES]
    .filter(({ name }) => extraNames.includes(name))
    .map(({ name, note }) => ({ name, note }));
  return items.length === 0 ? [] : [{ title: msg('hud-editing:catalog.group.menu'), items }];
};

export { menuGroup };
