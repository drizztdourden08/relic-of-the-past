/* @layer renderer-widgets @kind constants */
import type { LivePress } from './ControlsWidget.type';

const KEYBOARD = 'keyboard';

const NOTHING_PRESSED: LivePress = { ids: new Set(), device: null };

const TILE_MIN_WIDTH = 132;

export { KEYBOARD, NOTHING_PRESSED, TILE_MIN_WIDTH };
