/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { renderTone } from './render-tone';
import { toneRecord } from './tone-record';
import { TONES } from './tone-source.constants';

const extractTones = (rom: GbaRomReader): Buffer[] =>
  TONES.map(({ sound, song }) => toneRecord(rom, sound, renderTone(rom, song)));

export { extractTones };
