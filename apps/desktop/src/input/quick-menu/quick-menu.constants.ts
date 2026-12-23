/* @layer renderer-lib @kind constants */
import { SDL_AXIS } from '@rotp/game-data';
import type { InputBinding } from '@rotp/game-data';
import type { QuickStep } from './quick-menu.type';

const QUICK_STEPS: readonly QuickStep[] = ['up', 'down', 'left', 'right'];

const PICK_STICK: Record<QuickStep, InputBinding> = {
  up: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_Y, direction: '-', label: 'Right stick up' },
  down: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_Y, direction: '+', label: 'Right stick down' },
  left: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_X, direction: '-', label: 'Right stick left' },
  right: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_X, direction: '+', label: 'Right stick right' },
};

export { PICK_STICK, QUICK_STEPS };
