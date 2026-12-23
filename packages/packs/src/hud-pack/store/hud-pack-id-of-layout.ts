/* @layer shared-storage @kind logic */
import { LAYOUT_ID_PREFIX } from './hud-pack-store.constants';
import { isHudPackId } from './is-hud-pack-id';

const hudPackIdOfLayout = (layoutId: string): string | null => {
  if (!layoutId.startsWith(LAYOUT_ID_PREFIX)) return null;
  const id = layoutId.slice(LAYOUT_ID_PREFIX.length);
  return isHudPackId(id) ? id : null;
};

export { hudPackIdOfLayout };
