/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import type { GbaEntry, GbaPreset } from '../gba.type';
import { gbaSlotByte } from '../values/gba-slot-byte';
import { gbaValueOf } from '../values/gba-value-of';
import { PRESETS } from './gba-preset-of.constants';
import { gbaPresetValue } from './gba-preset-value';

const gbaPresetOf = (settings: GameSettings, entries: readonly GbaEntry[]): GbaPreset | null =>
  PRESETS.find((preset) => entries.every((entry) =>
    gbaSlotByte(entry.control, gbaValueOf(settings, entry)) === gbaSlotByte(entry.control, gbaPresetValue(entry.control, preset)))) ?? null;

export { gbaPresetOf };
