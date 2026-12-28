/* @layer renderer-widgets @kind constants */
import type { ControlsPrefs } from './ControlsWidget.type';

const TILE_MIN_WIDTH = 132;

const ACTIVE_DEVICE = 'active';

const DEFAULT_PREFS: ControlsPrefs = {
  view: 'mapping', device: ACTIVE_DEVICE, names: false, keyboard: 'used', shown: 'all', line: 'grid',
};

const NAMES_MIN_WIDTH = 520;

const NAMES_LARGEST = 1.6;

const NAMES_ROOM = { width: 620, height: 400 } as const;

const STICK_MOVED = 0.15;

const WIDE_KEY = 1.25;

const SHORT_WORD = 5;

const CHOICES_PREF = 'choices';

export { ACTIVE_DEVICE, CHOICES_PREF, DEFAULT_PREFS, NAMES_LARGEST, NAMES_MIN_WIDTH, NAMES_ROOM, SHORT_WORD, STICK_MOVED, TILE_MIN_WIDTH, WIDE_KEY };
