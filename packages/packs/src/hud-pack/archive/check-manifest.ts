/* @layer shared-storage @kind logic */
import { HUD_PACK_FORMAT, HUD_PACK_FORMAT_VERSION, isHudPackManifest } from '@rotp/hub-contracts';
import type { HudPackManifest } from '@rotp/hub-contracts';
import { HudPackError } from '../problem/hud-pack-error';

const formatVersionOf = (value: unknown): number | null => {
  if (typeof value !== 'object' || value === null) return null;
  if (!('format' in value) || value.format !== HUD_PACK_FORMAT) return null;
  return 'formatVersion' in value && typeof value.formatVersion === 'number' ? value.formatVersion : null;
};

const checkManifest = (value: unknown): HudPackManifest => {
  if ((formatVersionOf(value) ?? 0) > HUD_PACK_FORMAT_VERSION) throw new HudPackError('newer');
  if (!isHudPackManifest(value) || value.formatVersion < 1) throw new HudPackError('bad-manifest');
  return value;
};

export { checkManifest };
