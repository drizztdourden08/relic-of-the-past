/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneVoice } from './tone-source.type';
import { loopedPosition } from './looped-position';
import { noteAt } from './note-at';
import { readToneInstrument, readVoiceInstrument } from './read-tone-instrument';
import { readToneVoices } from './read-tone-voices';
import { toneSampleStep } from './tone-sample-step';
import { toneVolumeLevels } from './tone-volume-levels';
import { MIX_FRAME, SAMPLE_ENDED, VOICE_BANK } from './tone-source.constants';

const mixVoice = (rom: GbaRomReader, voice: ToneVoice, mix: number[]): void => {
  const { frame: start, key } = itemAt(voice.notes, 0, 'Tone note');
  const instrument = voice.bank === VOICE_BANK ? readVoiceInstrument(rom, key) : readToneInstrument(rom, voice.program);
  let position = 0;
  for (const [index, volume] of toneVolumeLevels(instrument, voice).entries()) {
    const frame = start + index;
    const step = toneSampleStep(rom, instrument, noteAt(voice.notes, frame), frame);
    for (let at = frame * MIX_FRAME; at < (frame + 1) * MIX_FRAME; at++) {
      position = loopedPosition(instrument, position);
      if (position === SAMPLE_ENDED) return;
      mix[at] = (mix[at] ?? 0) + instrument.sample.readInt8(position >> 8) * volume;
      position += step;
    }
  }
};

const renderVoices = (rom: GbaRomReader, voices: readonly ToneVoice[]): Int16Array => {
  const mix: number[] = [];
  for (const voice of voices) mixVoice(rom, voice, mix);
  return Int16Array.from({ length: mix.length }, (_, at) => Math.min(0x7fff, Math.max(-0x8000, (mix[at] ?? 0) >> 1)));
};

const renderTone = (rom: GbaRomReader, song: number): Int16Array => renderVoices(rom, readToneVoices(rom, song));

const renderShout = (rom: GbaRomReader, song: number): Int16Array =>
  renderVoices(rom, readToneVoices(rom, song).filter(({ bank }) => bank === VOICE_BANK));

export { renderShout, renderTone };
