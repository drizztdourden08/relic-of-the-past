/* @layer bridge-wasm @kind logic */
import { renderOriginalSound } from '../../bridge/sound-preview';
import { CHANNELS, FULL_SAMPLE, THUNDER_ID, THUNDER_SECONDS } from './rain-sound.constants';

const kept: { buffer: AudioBuffer | null } = { buffer: null };

const thunderOf = (context: AudioContext): AudioBuffer | null => {
  if (kept.buffer) return kept.buffer;
  const rendered = renderOriginalSound('sfx1', THUNDER_ID, THUNDER_SECONDS);
  if (!rendered) return null;
  const { samples, sampleRate } = rendered, buffer = context.createBuffer(CHANNELS, samples.length / CHANNELS, sampleRate);
  for (let channel = 0; channel < CHANNELS; channel += 1) {
    const out = buffer.getChannelData(channel);
    for (let at = 0; at < out.length; at += 1) out[at] = (samples[at * CHANNELS + channel] ?? 0) / FULL_SAMPLE;
  }
  kept.buffer = buffer;
  return buffer;
};

const playThunder = (context: AudioContext, target: AudioNode, level: number): void => {
  const buffer = thunderOf(context);
  if (!buffer || level <= 0) return;
  const source = context.createBufferSource(), gain = context.createGain();
  source.buffer = buffer;
  gain.gain.value = level;
  source.connect(gain).connect(target);
  source.onended = () => gain.disconnect();
  source.start();
};

export { playThunder };
