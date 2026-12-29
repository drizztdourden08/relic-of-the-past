/* @layer renderer-components @kind logic */
import {
  HUD_CONTROL_VARIABLES, HUD_ENTRY_VARIABLES, HUD_MENU_VARIABLES, HUD_VARIABLES, hudChoiceVariables,
} from '@rotp/hud';
import { choiceNames } from './choice-names';
import { MENU_PLACES } from './layout-refs.constants';
import type { HudVariableDef } from '@rotp/hud';
import type { LayoutRefs } from './layout-refs.type';

const withControls = (variables: readonly HudVariableDef[]): readonly HudVariableDef[] => {
  const known = new Set(variables.map(({ name }) => name));
  return [...variables, ...HUD_CONTROL_VARIABLES.filter(({ name }) => !known.has(name))];
};

const variablesForPlace = ({ place, choices }: Pick<LayoutRefs, 'choices' | 'place'>): readonly HudVariableDef[] => {
  if (!MENU_PLACES.has(place)) return withControls(HUD_VARIABLES);
  const chosen = hudChoiceVariables(choiceNames({ place, choices }));
  return withControls([...chosen, ...HUD_ENTRY_VARIABLES, ...HUD_MENU_VARIABLES, ...HUD_VARIABLES]);
};

export { variablesForPlace };
