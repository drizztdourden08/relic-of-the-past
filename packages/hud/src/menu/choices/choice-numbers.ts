/* @layer shared-hud @kind logic */
import { hudChoiceName } from '../../data/variables';
import { choiceValue } from './choice-value';
import type { HudMenu } from '../../types/hud-menu';
import type { HudMenuState } from '../menu-state.type';

const choiceNumbers = ({ choices = [] }: HudMenu, state: HudMenuState): Record<string, number> => (
  Object.fromEntries(choices.map((choice) => [hudChoiceName(choice.id), choiceValue(choice, state)]))
);

export { choiceNumbers };
