/* @layer shared-features @kind logic */
import type { GameSettings } from '../settings/settings.type';
import { gbaSlotByte } from './values/gba-slot-byte';
import { gbaValueOf } from './values/gba-value-of';
import { RULES_ON_THE_CARTRIDGE } from './wants-second-cartridge.constants';

const wantsSecondCartridge = (settings: GameSettings, isSeedPlayed = false): boolean =>
  settings.extraDungeon || RULES_ON_THE_CARTRIDGE
    .filter(({ seeds }) => !(isSeedPlayed && seeds === 'seed'))
    .some((entry) => gbaSlotByte(entry.control, gbaValueOf(settings, entry)) !== 0);

export { wantsSecondCartridge };
