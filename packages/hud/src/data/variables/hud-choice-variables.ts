/* @layer shared-hud @kind logic */
import { CHOICE_PREFIX } from './hud-choice-name.constants';
import type { HudVariableDef } from './variables.type';

const hudChoiceVariables = (names: readonly string[]): HudVariableDef[] => names
  .filter((name) => name.startsWith(CHOICE_PREFIX))
  .map((name) => ({ name, note: { key: 'hud:variable.choice.note', values: { name: name.slice(CHOICE_PREFIX.length) } } }));

export { hudChoiceVariables };
