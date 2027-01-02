/* @layer renderer-hud @kind logic */
import type { FairyFrame } from '../FairyCursor.type';
import { fairyFoot } from './fairy-foot';

const fairyFrame = (src: string): FairyFrame => {
  const frame: FairyFrame = { image: new Image(), foot: null };
  frame.image.onload = () => {
    const sample = document.createElement('canvas');
    sample.width = frame.image.naturalWidth;
    sample.height = frame.image.naturalHeight;
    const ctx = sample.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(frame.image, 0, 0);
    frame.foot = fairyFoot(ctx.getImageData(0, 0, sample.width, sample.height));
  };
  if (src) frame.image.src = src;
  return frame;
};

export { fairyFrame };
