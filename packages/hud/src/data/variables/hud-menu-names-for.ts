/* @layer shared-hud @kind logic */
import { ENTRY_NAMES, MENU_NAMES } from './hud-menu-names-for.constants';
import type { HudMenuNames } from './variables.type';

const hudMenuNamesFor = ({ entry }: { entry: boolean }): HudMenuNames => (entry ? ENTRY_NAMES : MENU_NAMES);

export { hudMenuNamesFor };
