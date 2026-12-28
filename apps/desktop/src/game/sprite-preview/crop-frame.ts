/* @layer bridge-wasm @kind logic */
import { CHANNELS } from './sprite-preview.constants';
import type { FrameBox, PreviewFrame } from './sprite-preview.type';

const cropFrame = ({ width, height, rgba }: PreviewFrame, box: FrameBox, margin = 0): PreviewFrame => {
  const left = Math.max(0, box.left - margin);
  const top = Math.max(0, box.top - margin);
  const wide = Math.min(width, box.right + margin) - left;
  const high = Math.min(height, box.bottom + margin) - top;
  const cropped = new Uint8ClampedArray(wide * high * CHANNELS);
  for (let row = 0; row < high; row += 1) {
    const from = ((top + row) * width + left) * CHANNELS;
    cropped.set(rgba.subarray(from, from + wide * CHANNELS), row * wide * CHANNELS);
  }
  return { width: wide, height: high, rgba: cropped };
};

export { cropFrame };
