/* @layer renderer-hud @kind constants */
import type { HudMenuPress, HudTouchTarget } from '@rotp/hud';

const LOADING_MODULE = 5;

const LINE_KINDS: readonly HudTouchTarget['kind'][] = ['node'];

const FINGER_REACH = 8;

const LEAST_WIDE = 224;

const REPEATED_PRESSES: ReadonlySet<HudMenuPress> = new Set<HudMenuPress>(['up', 'down', 'left', 'right', 'face-left', 'shoulder-left', 'shoulder-right']);
const REPEAT_AFTER_MS = 380;
const REPEAT_EVERY_MS = 90;

const KEYBOARD_PAGE = 'keyboard';

const TYPED_GLYPHS: Readonly<Partial<Record<HudMenuPress, string>>> = {
  'face-top': 'ShiftLeft', 'face-left': 'Backspace', 'shoulder-left': 'ArrowLeft', 'shoulder-right': 'ArrowRight', pause: 'Enter', cancel: 'Escape',
};

const ANY_KEY_GLYPH = 'buttons/keyboard/keyboard_any.svg';

const NO_SCOPE: Readonly<Record<string, number>> = {};

export {
  ANY_KEY_GLYPH, FINGER_REACH, KEYBOARD_PAGE, LEAST_WIDE, LINE_KINDS, LOADING_MODULE, NO_SCOPE, REPEATED_PRESSES, REPEAT_AFTER_MS, REPEAT_EVERY_MS,
  TYPED_GLYPHS,
};
