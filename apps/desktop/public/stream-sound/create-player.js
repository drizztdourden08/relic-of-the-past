import { HEADER_BYTES, PLAYER_PROCESSOR, PLAYER_WORKLET_PATH } from './sound-page.constants.js';

const createPlayer = async ({ sampleRate, targetMs, onReport, onState }) => {
  const context = new AudioContext({ sampleRate, latencyHint: 'interactive' });
  await context.audioWorklet.addModule(PLAYER_WORKLET_PATH);
  const node = new AudioWorkletNode(context, PLAYER_PROCESSOR, {
    numberOfInputs: 0,
    outputChannelCount: [2],
    processorOptions: { targetMs },
  });
  node.port.onmessage = ({ data }) => onReport(data);
  node.connect(context.destination);
  context.onstatechange = () => onState(context.state);
  onState(context.state);

  const push = (packet, sampleFrames) => {
    if (context.state === 'running') node.port.postMessage({ packet, offset: HEADER_BYTES, sampleFrames }, [packet]);
  };

  const close = () => {
    context.onstatechange = null;
    node.disconnect();
    return context.close();
  };

  return { sampleRate, push, resume: () => context.resume(), close };
};

export { createPlayer };
