/* @layer renderer-lib @kind constants */
import { allRoomPatches } from '@rotp/game-data';
import { LICENSES, SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';
import type { StudioBuilding } from './sprite-pack-host.type';

const FIRST_VERSION = '1.0.0';

const FIRST_LICENSE = LICENSES[0]?.id ?? '';

const RSPR_FILE = SPRITE_PACK_EXTENSION.replace('.', '');

const REFUSALS_SHOWN = 3;

const SPRITE_TOAST_MS = 12000;

const NO_ROM = '';

const NO_ON_PACKS: readonly string[] = [];

const BUILDINGS: readonly StudioBuilding[] = allRoomPatches().map(({ id, name, screen }) => ({ id, name, screens: [screen] }));

export { BUILDINGS, FIRST_LICENSE, FIRST_VERSION, NO_ON_PACKS, NO_ROM, REFUSALS_SHOWN, RSPR_FILE, SPRITE_TOAST_MS };
