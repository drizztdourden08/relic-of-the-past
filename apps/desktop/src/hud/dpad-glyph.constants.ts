/* @layer renderer-lib @kind constants */
import type { HudControllerKind } from '@rotp/hud';

const DPAD_PACK_OF_KIND: Readonly<Partial<Record<HudControllerKind, string>>> = {
  snes: 'snes', xbox: 'xbox', playstation: 'playstation', gamecube: 'gc',
  'switch-pro': 'switch', 'switch-2': 'switch', joycon: 'switch', generic: 'generic', touch: 'generic',
};

export { DPAD_PACK_OF_KIND };
