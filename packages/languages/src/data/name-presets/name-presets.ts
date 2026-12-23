/* @layer shared-game @kind logic */
import type { NamePack } from '../../names-pack/names-pack.type';
import { clonePack } from './clone-pack';
import { NAME_PRESETS } from './preset-list.constants';

const namePresets = (): NamePack[] => NAME_PRESETS.map(clonePack);

export { namePresets };
