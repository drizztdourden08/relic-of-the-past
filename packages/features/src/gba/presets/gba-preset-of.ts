/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import type { GbaEntry, GbaPreset } from '../gba.type';
import { gbaSlotByte } from '../values/gba-slot-byte';
import { gbaValueOf } from '../values/gba-value-of';
import { gbaPresetValue } from './gba-preset-value';

const PRESETS: readonly GbaPreset[] = ['original', 'cartridge', 'everything'];

const gbaPresetOf = (settings: GameSettings, entries: readonly GbaEntry[]): GbaPreset | null =>
  PRESETS.find((preset) => entries.every((entry) =>
    gbaSlotByte(entry.control, gbaValueOf(settings, entry)) === gbaSlotByte(entry.control, gbaPresetValue(entry.control, preset)))) ?? null;

export { gbaPresetOf };
