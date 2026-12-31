/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { readToneVoices } from './read-tone-voices';
import { renderVoices } from './render-voices';
import { VOICE_BANK } from './tone-source.constants';

const renderShout = (rom: GbaRomReader, song: number): Int16Array =>
  renderVoices(rom, readToneVoices(rom, song).filter(({ bank }) => bank === VOICE_BANK));

export { renderShout };
