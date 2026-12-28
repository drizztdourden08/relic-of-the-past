/* @layer renderer-components @kind logic */
import { HUD_CONTROL_VARIABLES, HUD_ENTRY_VARIABLES, HUD_MENU_VARIABLES, HUD_VARIABLES } from '@rotp/hud';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudVariableDef } from '@rotp/hud';
import type { LayoutPlace } from './layout-refs.type';

const withControls = (variables: readonly HudVariableDef[]): readonly HudVariableDef[] => {
  const known = new Set(variables.map(({ name }) => name));
  return [...variables, ...HUD_CONTROL_VARIABLES.filter(({ name }) => !known.has(name))];
};

const variablesForPlace = (place: LayoutPlace): readonly HudVariableDef[] =>
  withControls(MENU_PLACES.has(place) ? [...HUD_ENTRY_VARIABLES, ...HUD_MENU_VARIABLES, ...HUD_VARIABLES] : HUD_VARIABLES);

export { variablesForPlace };
