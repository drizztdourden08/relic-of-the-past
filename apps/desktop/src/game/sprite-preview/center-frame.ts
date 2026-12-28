/* @layer bridge-wasm @kind logic */
import { cropFrame } from './crop-frame';
import { PREVIEW_WIDTH } from './sprite-preview.constants';
import type { PreviewFrame } from './sprite-preview.type';

const centerFrame = (frame: PreviewFrame): PreviewFrame => {
  const left = Math.max(0, Math.floor((frame.width - PREVIEW_WIDTH) / 2));
  return cropFrame(frame, { left, top: 0, right: frame.width - left, bottom: frame.height });
};

export { centerFrame };
