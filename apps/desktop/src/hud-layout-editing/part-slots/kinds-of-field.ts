/* @layer renderer-components @kind logic */
import { PRESSES, SETTING_TYPES } from './kinds-of-field.constants';
import type { HudField, HudFieldChoice, HudInputKind } from '@rotp/hud';

const isPressChoice = (choices: readonly HudFieldChoice[] | undefined): boolean =>
  choices !== undefined && choices.length > 0
  && choices.every(({ value }) => PRESSES.some((press) => press.value === value));

const kindsOfField = ({ type, choices }: HudField): readonly HudInputKind[] => {
  if (type === 'list-ref') return ['list'];
  if (type === 'node') return ['element'];
  if (isPressChoice(choices)) return ['press'];
  return SETTING_TYPES.has(type) ? ['setting'] : [];
};

export { kindsOfField };
