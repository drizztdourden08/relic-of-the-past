/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import type { GbaEntry, GbaPreset } from '../gba.type';
import { gbaPatchOf } from '../values/gba-patch-of';
import { gbaPresetValue } from './gba-preset-value';

const gbaPresetPatch = (settings: GameSettings, entries: readonly GbaEntry[], preset: GbaPreset): Partial<GameSettings> =>
  entries.reduce<Partial<GameSettings>>(
    (patch, entry) => ({ ...patch, ...gbaPatchOf({ ...settings, ...patch }, entry, gbaPresetValue(entry.control, preset)) }),
    {},
  );

export { gbaPresetPatch };
