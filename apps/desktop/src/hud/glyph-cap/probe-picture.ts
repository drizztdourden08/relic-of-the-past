/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import type { CapPicture } from './glyph-cap.type';
import { FLAT_SPREAD, PROBE_SIZE, RGB_CHANNELS, SEEN_ALPHA, SOLID_ALPHA, WHITE_FROM } from './glyph-cap.constants';
import { newCanvas } from './new-canvas';

const seenBox = (data: Uint8ClampedArray): CapPicture['box'] | null => {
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

const takesColor = (data: Uint8ClampedArray, isOurs: boolean): boolean => {
  const low = RGB_CHANNELS.map(() => 255);
  const high = RGB_CHANNELS.map(() => 0);
  for (let at = 0; at < data.length; at += 4) {
    if (itemAt(data, at + 3) < SOLID_ALPHA) continue;
    for (const channel of RGB_CHANNELS) {
      const value = itemAt(data, at + channel);
      low[channel] = Math.min(itemAt(low, channel), value);
      high[channel] = Math.max(itemAt(high, channel), value);
    }
  }
  const isFlat = high.every((value, channel) => value - itemAt(low, channel) <= FLAT_SPREAD);
  return isFlat && (isOurs || low.every((value) => value >= WHITE_FROM));
};

const probePicture = (src: string, image: HTMLImageElement, isOurs: boolean): CapPicture | null => {
  const ctx = newCanvas(PROBE_SIZE);
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, PROBE_SIZE, PROBE_SIZE);
  const { data } = ctx.getImageData(0, 0, PROBE_SIZE, PROBE_SIZE);
  const box = seenBox(data);
  if (!box) return null;
  const across = image.naturalWidth / PROBE_SIZE;
  const down = image.naturalHeight / PROBE_SIZE;
  return {
    src, image, takesColor: takesColor(data, isOurs),
    box: { x: box.x * across, y: box.y * down, w: box.w * across, h: box.h * down },
  };
};

export { probePicture };
