/* @layer bridge-wasm @kind logic */
import { CHANNELS } from './sprite-preview.constants';
import type { FrameBox, PreviewFrame } from './sprite-preview.type';

const samePixel = (one: PreviewFrame, other: PreviewFrame, at: number): boolean =>
  one.rgba[at] === other.rgba[at] && one.rgba[at + 1] === other.rgba[at + 1] && one.rgba[at + 2] === other.rgba[at + 2];

const changedBox = (one: PreviewFrame, other: PreviewFrame): FrameBox | null => {
  const { width, height } = one;
  const box = { left: width, top: height, right: 0, bottom: 0 };
  for (let pixel = 0; pixel < width * height; pixel += 1) {
    if (samePixel(one, other, pixel * CHANNELS)) continue;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    box.left = Math.min(box.left, x);
    box.top = Math.min(box.top, y);
    box.right = Math.max(box.right, x + 1);
    box.bottom = Math.max(box.bottom, y + 1);
  }
  return box.right > box.left ? box : null;
};

export { changedBox };
