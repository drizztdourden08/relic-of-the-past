/* @layer shared-game @kind logic */
import type { NamePack } from '../../names-pack/names-pack.type';
import { clonePack } from './clone-pack';
import { PRESETS_BY_ID } from './preset-list.constants';

const namePreset = (id: string): NamePack | null => {
  const pack = PRESETS_BY_ID.get(id);
  return pack ? clonePack(pack) : null;
};

export { namePreset };
