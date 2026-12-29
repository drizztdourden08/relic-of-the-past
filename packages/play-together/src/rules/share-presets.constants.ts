/* @layer shared-together @kind constants */
import type { ShareGroup } from '../progress/progress.type';
import type { SharePreset, SharePresetId } from './rules.type';

const SHARE_GROUPS: readonly ShareGroup[] = ['items', 'hearts', 'keys', 'doors', 'story', 'purse'];

const SHARE_PRESETS: Readonly<Record<SharePresetId, SharePreset>> = {
  everything: { groups: SHARE_GROUPS, hasSharedBottles: true },
  items: { groups: ['items', 'hearts'], hasSharedBottles: false },
  see: { groups: [], hasSharedBottles: false },
};

const NEEDED_GROUPS: Readonly<Partial<Record<ShareGroup, readonly ShareGroup[]>>> = {
  doors: ['items', 'keys'],
  keys: ['doors', 'items'],
  story: ['items'],
};

export { NEEDED_GROUPS, SHARE_GROUPS, SHARE_PRESETS };
