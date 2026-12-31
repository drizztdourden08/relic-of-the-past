/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { renderShout } from './render-shout';
import { renderTone } from './render-tone';
import { toneRecord } from './tone-record';
import { MENU_SOUNDS, SHOUTS, SOUND_BYTES, SOUND_TABLE } from './tone-source.constants';

const songOf = (rom: GbaRomReader, sound: number): number => rom.romWord(SOUND_TABLE + sound * SOUND_BYTES);

const extractOptionTones = (rom: GbaRomReader): Buffer[] => [
  ...SHOUTS.map(sound => toneRecord(rom, sound, renderShout(rom, songOf(rom, sound)))),
  ...MENU_SOUNDS.map(sound => toneRecord(rom, sound, renderTone(rom, songOf(rom, sound)))),
];

export { extractOptionTones };
