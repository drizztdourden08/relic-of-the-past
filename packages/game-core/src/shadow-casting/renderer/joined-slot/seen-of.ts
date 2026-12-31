/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../joined-land';
import type { LightFrame } from '../renderer.type';

const seenOf = ({ places, view: { width, height } }: Pick<LightFrame, 'places' | 'view'>): Rect => {
  const { left = 0, top = 0 } = places[0] ?? {};
  return { left, top, right: left + width, bottom: top + height };
};

export { seenOf };
