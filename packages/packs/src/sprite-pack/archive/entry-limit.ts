/* @layer shared-storage @kind logic */
import { SPRITE_PACK_FILES, SPRITE_PREVIEW_RE, SPRITE_SHEET_RE } from '@rotp/hub-contracts';
import { SPRITE_PACK_LIMITS } from '../sprite-pack.constants';

const entryLimit = (name: string): number | null => {
  if (name === SPRITE_PACK_FILES.sheets || name === SPRITE_PACK_FILES.previews) return 0;
  if (name === SPRITE_PACK_FILES.manifest) return SPRITE_PACK_LIMITS.manifestBytes;
  if (name === SPRITE_PACK_FILES.license) return SPRITE_PACK_LIMITS.licenseBytes;
  if (SPRITE_SHEET_RE.test(name)) return SPRITE_PACK_LIMITS.sheetBytes;
  return SPRITE_PREVIEW_RE.test(name) ? SPRITE_PACK_LIMITS.previewBytes : null;
};

export { entryLimit };
