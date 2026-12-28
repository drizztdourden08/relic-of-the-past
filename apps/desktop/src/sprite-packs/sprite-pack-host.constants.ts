/* @layer renderer-lib @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { RoomPatchId } from '@rotp/game-data';
import { LICENSES, SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';

const FIRST_VERSION = '1.0.0';

const FIRST_LICENSE = LICENSES[0]?.id ?? '';

const RSPR_FILE = SPRITE_PACK_EXTENSION.replace('.', '');

const REFUSALS_SHOWN = 3;

const SPRITE_TOAST_MS = 12000;

const NO_ROM = '';

const NO_ON_PACKS: readonly string[] = [];

const BXEL_DIR = 'bxel';

const BUILDING_NAMES: Readonly<Record<RoomPatchId, MessageKey>> = {
  'patch-sanctuary-doorway': 'sprite-packs:building.sanctuary-doorway',
};

export {
  BUILDING_NAMES, BXEL_DIR, FIRST_LICENSE, FIRST_VERSION, NO_ON_PACKS, NO_ROM, REFUSALS_SHOWN, RSPR_FILE, SPRITE_TOAST_MS,
};
