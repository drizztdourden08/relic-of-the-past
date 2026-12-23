/* @layer shared-game @kind constants */
import type { NamePack } from '../../names-pack/names-pack.type';
import { GBA_NAMES } from './gba';
import { REDUX_NAMES } from './redux';

const NAME_PRESETS: readonly NamePack[] = [REDUX_NAMES, GBA_NAMES];

const PRESETS_BY_ID = new Map(NAME_PRESETS.map((pack) => [pack.id, pack]));

export { NAME_PRESETS, PRESETS_BY_ID };
