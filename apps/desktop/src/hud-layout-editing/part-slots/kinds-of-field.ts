/* @layer renderer-components @kind logic */
import { HUD_INPUT_KINDS } from '@rotp/hud';
import type { HudField, HudFieldChoice, HudInputKind } from '@rotp/hud';

const PRESSES = HUD_INPUT_KINDS.find(({ kind }) => kind === 'press')?.choices ?? [];
const SETTING_TYPES: ReadonlySet<string> = new Set(['choice', 'flag', 'integer', 'step']);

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
