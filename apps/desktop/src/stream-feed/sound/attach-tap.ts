/* @layer renderer-lib @kind logic */
import { BINARY_HEADER_BYTES } from '@rotp/stream-views';
import { publicAsset } from '@app/public-asset/public-asset';
import { TAP_CHUNK_FRAMES, TAP_PROCESSOR, TAP_WORKLET_FILE } from './sound-feed.constants';
import type { SoundFeedDeps, SoundTap, TapChunk } from './sound-feed.type';
import { writeSoundPacket } from './write-sound-packet';

const loaded = new WeakMap<AudioContext, Promise<void>>();

const loadTapModule = (context: AudioContext): Promise<void> => {
  const known = loaded.get(context) ?? context.audioWorklet.addModule(publicAsset(TAP_WORKLET_FILE));
  loaded.set(context, known);
  return known;
};

const attachTap = async (context: AudioContext, { post }: SoundFeedDeps): Promise<SoundTap> => {
  await loadTapModule(context);
  const node = new AudioWorkletNode(context, TAP_PROCESSOR, {
    numberOfInputs: 1,
    numberOfOutputs: 0,
    channelCount: 2,
    channelCountMode: 'explicit',
    processorOptions: { headerBytes: BINARY_HEADER_BYTES, chunkFrames: TAP_CHUNK_FRAMES },
  });
  const counter = { sequence: 0 };
  const send = (packet: ArrayBuffer, sampleFrames: number, position: number): void => {
    counter.sequence += 1;
    post(writeSoundPacket(packet, { sequence: counter.sequence, sampleRate: context.sampleRate, sampleFrames, position }));
  };
  const sendPause = (): void => {
    if (context.state !== 'running') send(new ArrayBuffer(BINARY_HEADER_BYTES), 0, 0);
  };
  node.port.onmessage = ({ data }: MessageEvent<TapChunk>) => send(data.packet, data.sampleFrames, data.position);
  context.addEventListener('statechange', sendPause);

  const detach = (): void => {
    context.removeEventListener('statechange', sendPause);
    node.port.onmessage = null;
    node.port.postMessage({ stop: true });
    node.port.close();
  };
  return { context, node, detach };
};

export { attachTap };
