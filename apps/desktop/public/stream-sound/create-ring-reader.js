/* @layer renderer-app @kind logic */
import { createSoundKernel, PHASES, TAPS } from './sound-kernel.js';

const createRingReader = ([left, right]) => {
  const kernel = createSoundKernel();
  const size = left.length;

  return (readAt, outputs, frame, gain) => {
    const whole = Math.floor(readAt);
    const place = (readAt - whole) * PHASES;
    const phase = Math.floor(place);
    const part = place - phase;
    const row = phase * TAPS;
    let at = (whole - (TAPS / 2 - 1) + size) % size;
    let sumLeft = 0;
    let sumRight = 0;
    for (let tap = row; tap < row + TAPS; tap += 1) {
      const weight = kernel[tap] + (kernel[tap + TAPS] - kernel[tap]) * part;
      sumLeft += left[at] * weight;
      sumRight += right[at] * weight;
      at = at + 1 === size ? 0 : at + 1;
    }
    outputs[0][frame] = sumLeft * gain;
    outputs[1][frame] = sumRight * gain;
  };
};

export { createRingReader };
