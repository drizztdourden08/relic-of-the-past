/* @layer renderer-app @kind logic */
import { HEADER_BYTES, MS_PER_SECOND, PLAYER_PROCESSOR, PLAYER_WORKLET_PATH } from './sound-page.constants.js';

const createPlayer = async ({ sampleRate, targetMs, onReport, onState }) => {
  const context = new AudioContext({ sampleRate, latencyHint: 'interactive' });
  await context.audioWorklet.addModule(PLAYER_WORKLET_PATH);
  const node = new AudioWorkletNode(context, PLAYER_PROCESSOR, {
    numberOfInputs: 0,
    outputChannelCount: [2],
    processorOptions: { targetMs, headerBytes: HEADER_BYTES },
  });
  node.port.onmessage = ({ data }) => {
    const heardMs = (context.outputLatency || context.baseLatency || 0) * MS_PER_SECOND;
    onReport({ ...data, delayMs: data.delayMs === null ? null : Math.round(data.delayMs + heardMs) });
  };
  node.connect(context.destination);
  context.onstatechange = () => onState(context.state);
  const { port1, port2 } = new MessageChannel();
  node.port.postMessage({ feed: port1 }, [port1]);

  const close = () => {
    context.onstatechange = null;
    node.disconnect();
    return context.close();
  };

  return { context, port: port2, resume: () => context.resume(), close };
};

export { createPlayer };
