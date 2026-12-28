/* @layer renderer-lib @kind constants */
import type { DeviceFamily } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';

const KIND_OF_TYPE: Readonly<Partial<Record<string, HudControllerKind>>> = {
  xbox360: 'xbox', xboxone: 'xbox',
  ps3: 'playstation', ps4: 'playstation', ps5: 'playstation',
  'switch-pro': 'switch-pro', 'joycon-left': 'joycon', 'joycon-right': 'joycon', 'joycon-pair': 'joycon',
  gamecube: 'gamecube',
};

const NINTENDO_VENDOR = 0x057e;

const KIND_OF_PRODUCT: Readonly<Partial<Record<number, HudControllerKind>>> = {
  0x2017: 'snes',
  0x2066: 'joycon',
  0x2067: 'joycon',
  0x2069: 'switch-2',
  0x2073: 'gamecube',
};

const KIND_OF_FAMILY: Readonly<Partial<Record<DeviceFamily, HudControllerKind>>> = {
  xbox: 'xbox', playstation: 'playstation', nintendo: 'switch-pro', keyboard: 'keyboard',
};

const HEX = 16;

export { HEX, KIND_OF_FAMILY, KIND_OF_PRODUCT, KIND_OF_TYPE, NINTENDO_VENDOR };
