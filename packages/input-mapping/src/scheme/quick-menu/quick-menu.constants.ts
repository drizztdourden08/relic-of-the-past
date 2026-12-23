/* @layer shared-input @kind constants */
import { SDL_BUTTON } from '@rotp/game-data';
import type { InputBinding } from '@rotp/game-data';

const DEFAULT_QUICK_MENU: InputBinding = { type: 'gamepad-button', index: SDL_BUTTON.RIGHT_STICK };

const KEYBOARD_QUICK_MENU: InputBinding = { type: 'keyboard', code: 'KeyF', label: 'F' };

export { DEFAULT_QUICK_MENU, KEYBOARD_QUICK_MENU };
