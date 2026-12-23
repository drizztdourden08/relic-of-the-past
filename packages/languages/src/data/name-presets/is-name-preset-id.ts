/* @layer shared-game @kind logic */
import { PRESETS_BY_ID } from './preset-list.constants';

const isNamePresetId = (id: string): boolean => PRESETS_BY_ID.has(id);

export { isNamePresetId };
