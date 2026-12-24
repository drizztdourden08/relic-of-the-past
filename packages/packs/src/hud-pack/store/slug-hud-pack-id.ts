/* @layer shared-storage @kind logic */
import { FALLBACK_PACK_ID, MAX_PACK_ID, SUFFIX_ROOM } from './hud-pack-store.constants';

const slugHudPackId = (value: string): string => {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, MAX_PACK_ID - SUFFIX_ROOM);
  return slug.replace(/-+$/, '') || FALLBACK_PACK_ID;
};

export { slugHudPackId };
