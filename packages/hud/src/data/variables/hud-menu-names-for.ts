/* @layer shared-hud @kind logic */
import { CURSOR_NAMES, HUD_ENTRY_VARIABLES } from './entry-variables-table.constants';
import { HUD_MENU_VARIABLES } from './menu-variables-table.constants';
import { HUD_ENTRY_TEXTS, HUD_MENU_TEXTS } from './texts-table.constants';
import type { HudMenuNames, HudVariableDef } from './variables.type';

const namesOf = (defs: readonly HudVariableDef[]): readonly string[] => defs.map(({ name }) => name);

const MENU_NAMES: HudMenuNames = {
  extraNames: [...namesOf(HUD_MENU_VARIABLES), ...CURSOR_NAMES],
  texts: namesOf(HUD_MENU_TEXTS),
};

const ENTRY_NAMES: HudMenuNames = {
  extraNames: [...namesOf(HUD_MENU_VARIABLES), ...namesOf(HUD_ENTRY_VARIABLES)],
  texts: [...namesOf(HUD_ENTRY_TEXTS), ...namesOf(HUD_MENU_TEXTS)],
};

const hudMenuNamesFor = ({ entry }: { entry: boolean }): HudMenuNames => (entry ? ENTRY_NAMES : MENU_NAMES);

export { hudMenuNamesFor };
