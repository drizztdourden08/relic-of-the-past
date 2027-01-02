/* @layer bridge-wasm @kind logic */
import type { CastCover, CoreCast, CoreLightFrame } from './core-frame.type';
import { FEET_ROWS, FEET_SHARE, FEWEST_COVERED, FLOOR_LAYERS, LOOKS_BELOW, SPRITE_LAYER } from './core-frame.constants';

const layersOver = ({ data, width, height }: CoreLightFrame['mask'], { left, right, top, bottom, isUnder, isHidden }: CoreCast, number: number): CastCover => {
  const layerAt = (x: number, y: number): number => data[(y * width + x) * 2] ?? SPRITE_LAYER;
  const counts = { feet: 0, feetCovered: 0, covered: 0 };
  let layers = 0;
  for (let y = Math.max(0, top); y <= bottom; y += 1) {
    const isFeet = y > bottom - FEET_ROWS;
    for (let x = Math.max(0, left); x <= right; x += 1) {
      if (data[(y * width + x) * 2 + 1] !== number) continue;
      const over = isHidden || layerAt(x, y) === SPRITE_LAYER ? 0 : 1 << layerAt(x, y);
      counts.feet += Number(isFeet);
      counts.feetCovered += Number(isFeet && over !== 0);
      counts.covered += Number(over !== 0);
      layers |= over;
    }
  }
  const middle = Math.min(width - 1, Math.max(0, Math.round((left + right) / 2)));
  const below = Array.from({ length: LOOKS_BELOW }, (_, down) => layerAt(middle, Math.min(height - 1, bottom + 1 + down)));
  return {
    layers: counts.covered < FEWEST_COVERED ? 0 : layers & FLOOR_LAYERS,
    floor: 1 << (below.find((layer) => layer !== SPRITE_LAYER) ?? SPRITE_LAYER),
    hasCoveredFeet: isUnder || counts.feetCovered > counts.feet * FEET_SHARE,
  };
};

export { layersOver };
