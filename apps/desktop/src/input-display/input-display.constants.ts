/* @layer renderer-lib @kind constants */
import type { InputDisplay } from './input-display.type';

const KEYBOARD_KEY = 'keyboard';

const EMPTY_DISPLAY: InputDisplay = { pads: [], readings: {}, keys: [], active: KEYBOARD_KEY, mapping: null };

const INPUT_SLICES = { setup: 'rotp-input-setup', live: 'rotp-input-live' } as const;

const CONTROLS_WIDGET = 'controls';

const AXIS_STEPS = 100;

const AXIS_PRESSED = 0.5;

export { AXIS_PRESSED, AXIS_STEPS, CONTROLS_WIDGET, EMPTY_DISPLAY, INPUT_SLICES, KEYBOARD_KEY };
