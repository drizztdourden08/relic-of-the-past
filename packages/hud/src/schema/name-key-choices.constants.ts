/* @layer shared-hud @kind constants */
import type { HudNameKey } from '../types/hud-interact';
import { choicesOf } from './choices-of';

const HUD_NAME_KEYS = choicesOf<HudNameKey>({
  shift: { key: 'hud:schema.name-key.shift' },
  numbers: { key: 'hud:schema.name-key.numbers' },
  erase: { key: 'hud:schema.name-key.erase' },
  space: { key: 'hud:schema.name-key.space' },
  left: { key: 'hud:schema.name-key.left' },
  right: { key: 'hud:schema.name-key.right' },
  end: { key: 'hud:schema.name-key.end' },
  back: { key: 'hud:schema.name-key.back' },
});

export { HUD_NAME_KEYS };
