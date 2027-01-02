/* @layer renderer-hud @kind logic */
import type { FairyFoot } from '../FairyCursor.type';

const fairyFoot = ({ data, width, height }: ImageData): FairyFoot | null => {
  let bottom = -1, left = 0, right = 0;
  const colors = new Set<number>();
  let brightest = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r = 0, g = 0, b = 0, a = 0] = data.subarray(i, i + 4);
    if (a < 96) continue;
    const x = (i / 4) % width, y = Math.floor(i / 4 / width);
    if (y > bottom) { bottom = y; left = x; }
    right = x;
    const color = (r << 16) | (g << 8) | b;
    brightest = Math.max(brightest, r, g, b);
    colors.add(color);
  }
  if (bottom < 0) return null;
  const palette = [...colors].filter(rgb => Math.max(rgb >> 16, (rgb >> 8) & 255, rgb & 255) >= brightest * 0.55)
    .map(rgb => `#${rgb.toString(16).padStart(6, '0')}`);
  return { x: (left + right + 1) / (2 * width) - 0.5, y: (bottom + 1) / height - 0.5, colors: palette };
};

export { fairyFoot };
