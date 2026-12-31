/* @layer shared-features @kind logic */
import type { GameSettings } from '../settings/settings.type';
import { GBA_ENTRIES } from './gba-entries.constants';
import { gbaSlotByte } from './values/gba-slot-byte';
import { gbaValueOf } from './values/gba-value-of';

const RULES_ON_THE_CARTRIDGE = GBA_ENTRIES.filter(({ needs, home }) => needs !== 'nothing' && 'in' in home && home.in === 'gbaRules');

const wantsSecondCartridge = (settings: GameSettings): boolean =>
  settings.extraDungeon || RULES_ON_THE_CARTRIDGE.some((entry) => gbaSlotByte(entry.control, gbaValueOf(settings, entry)) !== 0);

export { wantsSecondCartridge };
