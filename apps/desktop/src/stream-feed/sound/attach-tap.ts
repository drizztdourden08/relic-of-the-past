/* @layer renderer-lib @kind logic */
import { AUDIO_HEADER_AT } from '@rotp/stream-views';
import { publicAsset } from '@app/public-asset/public-asset';
import { GAME_SOUND_LAG, MS_PER_SECOND, TAP_CHUNK_FRAMES, TAP_PROCESSOR, TAP_WORKLET_FILE } from './sound-feed.constants';
import type { SoundFeedDeps, SoundTap, TapSource } from './sound-feed.type';
import { soundHeader } from './sound-header';

const loaded = new WeakMap<AudioContext, Promise<void>>();

const loadTapModule = (context: AudioContext): Promise<void> => {
  const known = loaded.get(context) ?? context.audioWorklet.addModule(publicAsset(TAP_WORKLET_FILE));
  loaded.set(context, known);
  return known;
};

const delayOf = (context: AudioContext, ms: number): DelayNode => {
  const delayTime = Math.round((ms / MS_PER_SECOND) * context.sampleRate) / context.sampleRate;
  return new DelayNode(context, { delayTime, maxDelayTime: delayTime + 1, channelCount: 2, channelCountMode: 'explicit' });
};

const attachTap = async ({ context, bufferMs }: TapSource, { post, handOver }: SoundFeedDeps): Promise<SoundTap> => {
  await loadTapModule(context);
  const lagMs = bufferMs * GAME_SOUND_LAG.buffers + GAME_SOUND_LAG.queueMs;
  const node = new AudioWorkletNode(context, TAP_PROCESSOR, {
    numberOfInputs: 1,
    numberOfOutputs: 0,
    channelCount: 2,
    channelCountMode: 'explicit',
    processorOptions: {
      header: soundHeader(context.sampleRate, TAP_CHUNK_FRAMES),
      at: { sequence: AUDIO_HEADER_AT.sequence, time: AUDIO_HEADER_AT.time },
      chunkFrames: TAP_CHUNK_FRAMES,
      lagMs,
    },
  });
  const packDelay = delayOf(context, lagMs);
  packDelay.connect(node);
  const { port1, port2 } = new MessageChannel();
  node.port.postMessage({ out: port1 }, [port1]);
  handOver(port2);
  const sendPause = (): void => {
    if (context.state !== 'running') post(soundHeader(context.sampleRate, 0));
  };
  context.addEventListener('statechange', sendPause);

  const detach = (): void => {
    context.removeEventListener('statechange', sendPause);
    packDelay.disconnect();
    node.port.postMessage({ stop: true });
    node.port.close();
  };
  return { context, inputs: { game: node, pack: packDelay }, detach };
};

export { attachTap };
