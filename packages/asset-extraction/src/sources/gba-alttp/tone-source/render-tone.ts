/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneVoice } from './tone-source.type';
import { readToneInstrument } from './read-tone-instrument';
import { readToneVoices } from './read-tone-voices';
import { toneSampleStep } from './tone-sample-step';
import { noteAt, toneVolumeLevels } from './tone-volume-levels';
import { MIX_FRAME } from './tone-source.constants';

const mixVoice = (rom: GbaRomReader, voice: ToneVoice, mix: number[]): void => {
  const instrument = readToneInstrument(rom, voice.program);
  const { sample, loopStart, loopEnd } = instrument;
  const end = loopEnd === 0 ? sample.length : loopEnd;
  const start = voice.notes[0].frame;
  let position = 0;
  for (const [index, volume] of toneVolumeLevels(instrument, voice).entries()) {
    const frame = start + index;
    const step = toneSampleStep(rom, instrument, noteAt(voice.notes, frame), frame);
    for (let at = frame * MIX_FRAME; at < (frame + 1) * MIX_FRAME; at++) {
      if (position >> 8 >= end) {
        if (loopEnd === 0) return;
        position -= (loopEnd - loopStart) << 8;
      }
      mix[at] = (mix[at] ?? 0) + sample.readInt8(position >> 8) * volume;
      position += step;
    }
  }
};

const renderTone = (rom: GbaRomReader, song: number): Int16Array => {
  const mix: number[] = [];
  for (const voice of readToneVoices(rom, song)) mixVoice(rom, voice, mix);
  return Int16Array.from({ length: mix.length }, (_, at) => Math.min(0x7fff, Math.max(-0x8000, (mix[at] ?? 0) >> 1)));
};

export { renderTone };
