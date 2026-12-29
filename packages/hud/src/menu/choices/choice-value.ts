/* @layer shared-hud @kind logic */
import type { HudMenuChoice } from '../../types/hud-menu';
import type { HudMenuState } from '../menu-state.type';

const choiceValue = ({ id, values }: HudMenuChoice, { choices }: Pick<HudMenuState, 'choices'>): number => {
  const kept = choices[id];
  return kept !== undefined && values.includes(kept) ? kept : values[0] ?? 0;
};

export { choiceValue };
