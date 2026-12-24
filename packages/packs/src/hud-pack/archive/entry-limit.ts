/* @layer shared-storage @kind logic */
import { HUD_PACK_FILES } from '@rotp/hub-contracts';
import { HUD_PACK_LIMITS } from '../hud-pack.constants';
import { PICTURE_ENTRY_RE } from './entry-limit.constants';

const entryLimit = (name: string): number | null => {
  if (name === HUD_PACK_FILES.manifest) return HUD_PACK_LIMITS.manifestBytes;
  if (name === HUD_PACK_FILES.layout) return HUD_PACK_LIMITS.layoutBytes;
  if (name === HUD_PACK_FILES.license) return HUD_PACK_LIMITS.licenseBytes;
  if (name === HUD_PACK_FILES.glyphs) return 0;
  return PICTURE_ENTRY_RE.test(name) ? HUD_PACK_LIMITS.pictureBytes : null;
};

export { entryLimit };
