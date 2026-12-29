/* @layer shared-hud @kind logic */
import { choiceValue } from '../choices';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

const stepChoice = ({ menu, state }: MenuGround, id: string, to?: number): HudMenuState => {
  const choice = menu.choices?.find((one) => one.id === id);
  if (!choice) return state;
  const { values } = choice;
  const next = to ?? values[(values.indexOf(choiceValue(choice, state)) + 1) % values.length];
  return next === undefined ? state : { ...state, choices: { ...state.choices, [id]: next } };
};

export { stepChoice };
