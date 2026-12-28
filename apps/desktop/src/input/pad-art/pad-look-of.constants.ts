/* @layer renderer-lib @kind constants */
import type { PadLook } from './pad-art.type';

const LOOK_OF_TYPE: Readonly<Record<string, PadLook>> = {
  xbox360: 'xbox', xboxone: 'xbox',
  ps3: 'playstation', ps4: 'playstation', ps5: 'playstation',
  'switch-pro': 'nintendo', 'joycon-left': 'nintendo', 'joycon-right': 'nintendo', 'joycon-pair': 'nintendo',
  gamecube: 'gamecube',
};

export { LOOK_OF_TYPE };
