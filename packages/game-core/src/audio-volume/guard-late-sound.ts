/* @layer bridge-wasm @kind logic */
import { LATE_BUFFERS, QUIET_IN_S } from './audio-volume.constants';
import type { Sdl2Audio } from './audio-volume.type';

const guardLateSound = ({ audioContext, scriptProcessorNode }: Sdl2Audio): GainNode => {
  const guard = audioContext.createGain(), { gain } = guard, patience = LATE_BUFFERS * scriptProcessorNode.bufferSize / audioContext.sampleRate;
  const holdOpen = (): void => {
    const now = audioContext.currentTime;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(1, now);
    gain.setValueAtTime(1, now + patience);
    gain.linearRampToValueAtTime(0, now + patience + QUIET_IN_S);
  };
  scriptProcessorNode.addEventListener('audioprocess', holdOpen);
  scriptProcessorNode.connect(guard);
  return guard;
};

export { guardLateSound };
