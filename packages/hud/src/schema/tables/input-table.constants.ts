/* @layer shared-hud @kind constants */
import { HUD_PRESSES } from '../choices.constants';
import type { HudInputTable } from '../schema.type';

const INPUT_TABLE: HudInputTable = {
  value: { type: 'value', label: { key: 'hud:schema.input-kind.value' } },
  expression: { type: 'expr', label: { key: 'hud:schema.input-kind.expression' } },
  text: { type: 'words', label: { key: 'hud:schema.input-kind.text' } },
  picture: { type: 'picture', label: { key: 'hud:schema.input-kind.picture' } },
  color: { type: 'paint', label: { key: 'hud:schema.input-kind.color' } },
  press: { type: 'choice', label: { key: 'hud:schema.input-kind.press' }, choices: HUD_PRESSES },
  list: { type: 'list-ref', label: { key: 'hud:schema.input-kind.list' } },
  element: { type: 'node', label: { key: 'hud:schema.input-kind.element' } },
  setting: { type: 'custom', label: { key: 'hud:schema.input-kind.setting' } },
};

export { INPUT_TABLE };
