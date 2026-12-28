/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import { noteAt } from './note-at';
import type { ToneInstrument, ToneVoice } from './tone-source.type';
import { RELEASE_BASE } from './tone-source.constants';

const envelopeLevels = (envelope: ToneInstrument['envelope'], frames: number): number[] => {
  const levels: number[] = [];
  let level = 0;
  for (const { frames: length, target } of envelope) {
    const step = Math.trunc((target - level) / length);
    for (let frame = 1; frame < length; frame++) levels.push(level + step * frame);
    levels.push(target);
    level = target;
  }
  while (levels.length < frames) levels.push(level);
  return levels;
};

const outputVolume = (level: number): number => (level * 3) >> 9;

const toneVolumeLevels = (instrument: ToneInstrument, voice: ToneVoice): number[] => {
  const { notes, releaseFrame } = voice;
  const start = itemAt(notes, 0, 'Tone note').frame;
  const held = envelopeLevels(instrument.envelope, releaseFrame - start)
    .slice(0, releaseFrame - start)
    .map((envelope, index) => (noteAt(notes, start + index).velocity * 16 * envelope) >> 11);
  const volumes = held.map(outputVolume);
  let level = held.at(-1) ?? 0;
  for (;;) {
    level = (level * (instrument.release + RELEASE_BASE)) >> 9;
    if (outputVolume(level) === 0) return volumes;
    volumes.push(outputVolume(level));
  }
};

export { toneVolumeLevels };
