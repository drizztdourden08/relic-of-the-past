/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { GBA_NAMES } from './gba';
import { REDUX_NAMES } from './redux';

const NAME_PRESETS: readonly NamePack[] = [REDUX_NAMES, GBA_NAMES];

const BY_ID = new Map(NAME_PRESETS.map((pack) => [pack.id, pack]));

const clone = (pack: NamePack): NamePack => JSON.parse(JSON.stringify(pack)) as NamePack;

const namePresets = (): NamePack[] => NAME_PRESETS.map(clone);

const namePreset = (id: string): NamePack | null => {
  const pack = BY_ID.get(id);
  return pack ? clone(pack) : null;
};

const isNamePresetId = (id: string): boolean => BY_ID.has(id);

export { isNamePresetId, namePreset, namePresets };
