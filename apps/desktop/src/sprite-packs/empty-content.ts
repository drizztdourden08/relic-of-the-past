/* @layer renderer-lib @kind logic */
import { SPRITE_PACK_FORMAT, SPRITE_PACK_FORMAT_VERSION } from '@rotp/hub-contracts';
import type { SpritePackContent } from '@rotp/packs';
import { FIRST_LICENSE, FIRST_VERSION } from './sprite-pack-host.constants';

const emptyContent = (name: string): SpritePackContent => ({
  manifest: {
    format: SPRITE_PACK_FORMAT,
    formatVersion: SPRITE_PACK_FORMAT_VERSION,
    id: '', name, author: '', version: FIRST_VERSION, license: FIRST_LICENSE, description: '',
    replacements: [],
    roomPatches: [],
    previews: [],
  },
  sheets: {},
  previews: {},
  licenseText: null,
});

export { emptyContent };
