/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import { PROBE_SIZE, SEEN_ALPHA } from './arm-pictures.constants';
import type { ArmPicture } from './dpad-picture.type';
import { newCanvas } from './new-canvas';

const seenBox = (data: Uint8ClampedArray): ArmPicture['box'] | null => {
  const seen = Array.from({ length: PROBE_SIZE * PROBE_SIZE }, (_, at) => at)
    .filter((at) => itemAt(data, at * 4 + 3) >= SEEN_ALPHA);
  if (seen.length === 0) return null;
  const box = seen.reduce((edges, at) => {
    const x = at % PROBE_SIZE;
    const y = Math.floor(at / PROBE_SIZE);
    return {
      left: Math.min(edges.left, x), right: Math.max(edges.right, x + 1),
      top: Math.min(edges.top, y), bottom: Math.max(edges.bottom, y + 1),
    };
  }, { left: PROBE_SIZE, right: 0, top: PROBE_SIZE, bottom: 0 });
  return { x: box.left, y: box.top, w: box.right - box.left, h: box.bottom - box.top };
};

const probePicture = (src: string, image: HTMLImageElement): ArmPicture | null => {
  const ctx = newCanvas(PROBE_SIZE);
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, PROBE_SIZE, PROBE_SIZE);
  const box = seenBox(ctx.getImageData(0, 0, PROBE_SIZE, PROBE_SIZE).data);
  if (!box) return null;
  const across = image.naturalWidth / PROBE_SIZE;
  const down = image.naturalHeight / PROBE_SIZE;
  return { src, image, box: { x: box.x * across, y: box.y * down, w: box.w * across, h: box.h * down } };
};

export { probePicture };
