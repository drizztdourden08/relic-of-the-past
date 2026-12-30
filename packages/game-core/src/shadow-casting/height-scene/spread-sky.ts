/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { FULL_MARK, SKY_SHARE } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const commonEntries = (sky: Uint8Array, entries: Uint8Array): Set<number> => {
  const counts = new Map<number, number>();
  let all = 0;
  for (const [pixel, mark] of sky.entries()) {
    if (mark === 0) continue;
    counts.set(entries[pixel] ?? 0, (counts.get(entries[pixel] ?? 0) ?? 0) + 1);
    all += 1;
  }
  return new Set([...counts].filter(([, count]) => count > all * SKY_SHARE).map(([entry]) => entry));
};

const spreadSky = ({ sky, water }: Pick<SceneDraft, 'sky' | 'water'>, { entries, width }: AreaPixels): void => {
  const common = commonEntries(sky, entries), queue: number[] = [];
  const offer = (pixel: number): void => {
    if (sky[pixel] !== 0 || !common.has(entries[pixel] ?? 0)) return;
    sky[pixel] = FULL_MARK;
    water[pixel] = 0;
    queue.push(pixel);
  };
  const besides = (pixel: number): number[] => [pixel % width > 0 ? pixel - 1 : pixel, pixel % width < width - 1 ? pixel + 1 : pixel, pixel - width, pixel + width];
  for (const [pixel, mark] of sky.entries()) if (mark !== 0) besides(pixel).forEach(offer);
  for (const pixel of queue) besides(pixel).forEach(offer);
};

export { spreadSky };
