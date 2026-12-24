/* @layer shared-storage @kind logic */
import { HUD_PACK_FORMAT, HUD_PACK_FORMAT_VERSION, isHudPackManifest } from '@rotp/hub-contracts';
import type { HudPackManifest } from '@rotp/hub-contracts';
import { MAX_UNSAFE_DETAIL } from '../hud-pack.constants';
import { HudPackError } from '../problem/hud-pack-error';
import { unsafeManifestText } from '../refs/unsafe-manifest-text';

const formatVersionOf = (value: unknown): number | null => {
  if (typeof value !== 'object' || value === null) return null;
  if (!('format' in value) || value.format !== HUD_PACK_FORMAT) return null;
  return 'formatVersion' in value && typeof value.formatVersion === 'number' ? value.formatVersion : null;
};

const checkManifest = (value: unknown): HudPackManifest => {
  if ((formatVersionOf(value) ?? 0) > HUD_PACK_FORMAT_VERSION) throw new HudPackError('newer');
  if (!isHudPackManifest(value) || value.formatVersion < 1) throw new HudPackError('bad-manifest');
  const unsafe = unsafeManifestText(value);
  if (unsafe !== null) throw new HudPackError('unsafe', unsafe.slice(0, MAX_UNSAFE_DETAIL));
  return value;
};

export { checkManifest };
