/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import { GBA_ENTRIES } from '../gba-entries.constants';
import type { GbaEntry, GbaValue } from '../gba.type';
import { GBA_COMPANIONS } from './gba-chosen-patch.constants';
import { gbaOffValue } from './gba-off-value';
import { gbaPatchOf } from './gba-patch-of';
import { gbaValueOf } from './gba-value-of';

const gbaChosenPatch = (settings: GameSettings, entry: GbaEntry, value: GbaValue): Partial<GameSettings> => {
  const patch = gbaPatchOf(settings, entry, value);
  const companion = GBA_COMPANIONS.find(({ id, value: chosen }) => id === entry.id && chosen === value);
  const brought = GBA_ENTRIES.find(({ id }) => id === companion?.brings);
  if (companion === undefined || brought === undefined) return patch;
  const isOff = gbaValueOf(settings, brought) === gbaOffValue(brought.control);
  return isOff ? { ...patch, ...gbaPatchOf({ ...settings, ...patch }, brought, companion.as) } : patch;
};

export { gbaChosenPatch };
