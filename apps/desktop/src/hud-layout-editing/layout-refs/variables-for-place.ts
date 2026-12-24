/* @layer renderer-components @kind logic */
import { HUD_ENTRY_VARIABLES, HUD_MENU_VARIABLES, HUD_VARIABLES } from '@rotp/hud';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudVariableDef } from '@rotp/hud';
import type { LayoutPlace } from './layout-refs.type';

const variablesForPlace = (place: LayoutPlace): readonly HudVariableDef[] =>
  (MENU_PLACES.has(place) ? [...HUD_ENTRY_VARIABLES, ...HUD_MENU_VARIABLES, ...HUD_VARIABLES] : HUD_VARIABLES);

export { variablesForPlace };
