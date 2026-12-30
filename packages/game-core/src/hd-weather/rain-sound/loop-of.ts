/* @layer bridge-wasm @kind logic */
import { renderOriginalSound } from '../../bridge/sound-preview';
import { CHANNELS, FULL_SAMPLE, LOOP } from './rain-sound.constants';

const kept = new Map<number, AudioBuffer>();

const renderLoop = (context: AudioContext, soundId: number): AudioBuffer | null => {
  const rendered = renderOriginalSound('ambient', soundId, LOOP.lead + LOOP.length + LOOP.blend);
  if (!rendered) return null;
  const { samples, sampleRate } = rendered, lead = Math.round(LOOP.lead * sampleRate), blend = Math.round(LOOP.blend * sampleRate);
  const length = Math.floor(samples.length / CHANNELS) - lead - blend;
  const buffer = context.createBuffer(CHANNELS, length, sampleRate);
  for (let channel = 0; channel < CHANNELS; channel += 1) {
    const out = buffer.getChannelData(channel), sampleAt = (at: number): number => (samples[(lead + at) * CHANNELS + channel] ?? 0) / FULL_SAMPLE;
    for (let at = 0; at < length; at += 1) {
      const share = Math.min(1, at / blend);
      out[at] = sampleAt(at) * Math.sqrt(share) + (share < 1 ? sampleAt(length + at) * Math.sqrt(1 - share) : 0);
    }
  }
  return buffer;
};

const loopOf = (context: AudioContext, soundId: number): AudioBuffer | null => {
  const buffer = kept.get(soundId) ?? renderLoop(context, soundId);
  if (buffer) kept.set(soundId, buffer);
  return buffer;
};

export { loopOf };
