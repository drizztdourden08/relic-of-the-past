/* @layer renderer-widgets @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PadLook } from '@app/input/pad-art';

const PLACE_NAMES: Readonly<Partial<Record<string, Text>>> = {
  LEFT_X: msg('widgets:controls.part.left-stick'),
  RIGHT_X: msg('widgets:controls.part.right-stick'),
  DPAD_UP: msg('widgets:controls.part.dpad'),
};

const WORD_NAMES: Readonly<Partial<Record<string, Text>>> = {
  Cross: msg('widgets:controls.part.cross'),
  Circle: msg('widgets:controls.part.circle'),
  Square: msg('widgets:controls.part.square'),
  Triangle: msg('widgets:controls.part.triangle'),
  View: msg('widgets:controls.part.view'),
  Menu: msg('widgets:controls.part.menu'),
  Share: msg('widgets:controls.part.share'),
  Options: msg('widgets:controls.part.options'),
  Mute: msg('widgets:controls.part.mute'),
  Minus: msg('widgets:controls.part.minus'),
  Plus: msg('widgets:controls.part.plus'),
  Home: msg('widgets:controls.part.home'),
  Capture: msg('widgets:controls.part.capture'),
  Start: msg('widgets:controls.part.start'),
  'PS Button': 'PS',
  'Select / Back': msg('widgets:controls.part.back'),
  'Start / Menu': msg('widgets:controls.part.start'),
  'Home / Guide': msg('widgets:controls.part.home'),
  'Extra 1': msg('widgets:controls.part.extra', { number: 1 }),
  'Button 1 (South)': 'S',
  'Button 2 (East)': 'E',
  'Button 3 (West)': 'W',
  'Button 4 (North)': 'N',
};

const TOP_POSITIONS = ['LEFT_SHOULDER', 'RIGHT_SHOULDER', 'LEFT_TRIGGER', 'RIGHT_TRIGGER'] as const;

const TOP_NAMES: Readonly<Record<PadLook, readonly string[]>> = {
  xbox: ['LB', 'RB', 'LT', 'RT'],
  playstation: ['L1', 'R1', 'L2', 'R2'],
  nintendo: ['L', 'R', 'ZL', 'ZR'],
  gamecube: ['ZL', 'Z', 'L', 'R'],
  snes: ['L', 'R', 'ZL', 'ZR'],
  generic: ['LB', 'RB', 'LT', 'RT'],
};

const EXTRA_NAMES: Readonly<Partial<Record<string, Text>>> = {
  Touchpad: msg('widgets:controls.part.touchpad'),
  'Paddle R1': msg('widgets:controls.part.paddle', { name: 'R1' }),
  'Paddle L1': msg('widgets:controls.part.paddle', { name: 'L1' }),
  'Paddle R2': msg('widgets:controls.part.paddle', { name: 'R2' }),
  'Paddle L2': msg('widgets:controls.part.paddle', { name: 'L2' }),
  'Misc 2': msg('widgets:controls.part.extra', { number: 2 }),
  'Misc 3': msg('widgets:controls.part.extra', { number: 3 }),
  'Misc 4': msg('widgets:controls.part.extra', { number: 4 }),
  'Misc 5': msg('widgets:controls.part.extra', { number: 5 }),
  'Misc 6': msg('widgets:controls.part.extra', { number: 6 }),
};

export { EXTRA_NAMES, PLACE_NAMES, TOP_NAMES, TOP_POSITIONS, WORD_NAMES };
