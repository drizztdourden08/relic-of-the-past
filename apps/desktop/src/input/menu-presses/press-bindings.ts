/* @layer renderer-lib @kind logic */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import { extraVerbBinding, roleBinding } from '@rotp/input-mapping';
import { CORE_PRESSES, EXTRA_PRESSES, LOOK_PRESSES, NO_BINDING } from './menu-presses.constants';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { PressBinding } from './press-bindings.type';

const ownMapButton = (use: ExtraVerbUse): PressBinding[] => {
  const binding = roleBinding(use, { kind: 'map' });
  return binding ? [['map', binding]] : [];
};

const lookBindings = (use: ExtraVerbUse): PressBinding[] => {
  const isByKeys = use.bindings.core.confirm.type === 'keyboard';
  return LOOK_PRESSES.map(([press, verb, key]) => [press, extraVerbBinding(verb, use) ?? (isByKeys ? key : NO_BINDING)]);
};

const padNavigation = (use: ExtraVerbUse): PressBinding[] => {
  if (use.bindings.core.confirm.type === 'keyboard') return [];
  return [
    ['up', { type: 'gamepad-button', index: SDL_BUTTON.DPAD_UP }],
    ['down', { type: 'gamepad-button', index: SDL_BUTTON.DPAD_DOWN }],
    ['left', { type: 'gamepad-button', index: SDL_BUTTON.DPAD_LEFT }],
    ['right', { type: 'gamepad-button', index: SDL_BUTTON.DPAD_RIGHT }],
    ['up', { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_Y, direction: '-' }],
    ['down', { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_Y, direction: '+' }],
    ['left', { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_X, direction: '-' }],
    ['right', { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_X, direction: '+' }],
  ];
};

const pressBindings = (use: ExtraVerbUse, navigatePad = false): PressBinding[] => [
  ...(navigatePad ? padNavigation(use) : []),
  ...CORE_PRESSES.map(([press, verb]): PressBinding => [press, use.bindings.core[verb]]),
  ...ownMapButton(use),
  ...EXTRA_PRESSES.map(([press, verb]): PressBinding => [press, extraVerbBinding(verb, use) ?? NO_BINDING]),
  ...lookBindings(use),
];

export { pressBindings };
