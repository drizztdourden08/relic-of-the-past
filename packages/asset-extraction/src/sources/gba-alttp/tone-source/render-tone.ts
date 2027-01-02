/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { readToneVoices } from './read-tone-voices';
import { renderVoices } from './render-voices';

const renderTone = (rom: GbaRomReader, song: number): Int16Array => renderVoices(rom, readToneVoices(rom, song));

export { renderTone };
