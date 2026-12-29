/* @layer shared-together @kind logic */
import type { ShareGroup, ShareRules } from '../progress/progress.type';
import { NEEDED_GROUPS, SHARE_GROUPS } from './share-presets.constants';

const withNeededGroups = ({ groups, hasSharedBottles }: ShareRules): ShareRules => {
  const wanted = new Set<ShareGroup>(groups);
  for (const group of wanted) for (const needed of NEEDED_GROUPS[group] ?? []) wanted.add(needed);
  return { groups: SHARE_GROUPS.filter((group) => wanted.has(group)), hasSharedBottles: hasSharedBottles && wanted.has('items') };
};

export { withNeededGroups };
