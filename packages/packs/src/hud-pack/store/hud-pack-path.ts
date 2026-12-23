/* @layer shared-storage @kind logic */
import { HudPackError } from '../problem/hud-pack-error';
import { HUD_PACKS_DIR } from './hud-pack-store.constants';
import { isHudPackId } from './is-hud-pack-id';

const hudPackPath = (id: string, file = ''): string => {
  if (!isHudPackId(id)) throw new HudPackError('missing');
  return file === '' ? `${HUD_PACKS_DIR}/${id}` : `${HUD_PACKS_DIR}/${id}/${file}`;
};

export { hudPackPath };
