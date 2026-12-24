/* @layer shared-storage @kind logic */
import { MAX_PACK_ID, SUFFIX_ROOM } from './names-store.constants';

const slugPackId = (value: string): string => {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, MAX_PACK_ID - SUFFIX_ROOM);
  return slug.replace(/-+$/g, '') || 'names';
};

export { slugPackId };
