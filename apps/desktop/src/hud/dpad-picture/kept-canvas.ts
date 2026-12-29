/* @layer renderer-lib @kind logic */
import { MAX_KEPT } from './arm-pictures.constants';

const kept = new Map<string, HTMLCanvasElement>();

const keptCanvas = (key: string, paint: () => HTMLCanvasElement | null): HTMLCanvasElement | null => {
  const known = kept.get(key);
  if (known) return known;
  const canvas = paint();
  if (!canvas) return null;
  if (kept.size >= MAX_KEPT) kept.delete(kept.keys().next().value ?? '');
  kept.set(key, canvas);
  return canvas;
};

export { keptCanvas };
