/* @layer shared-hud @kind logic */
import { ENTRY_NAMES, MENU_NAMES } from './hud-menu-names-for.constants';
import type { HudMenuNames } from './variables.type';

const hudMenuNamesFor = ({ entry, choices = [] }: { entry: boolean; choices?: readonly string[] }): HudMenuNames => {
  const names = entry ? ENTRY_NAMES : MENU_NAMES;
  return choices.length === 0 ? names : { ...names, extraNames: [...names.extraNames, ...choices] };
};

export { hudMenuNamesFor };
