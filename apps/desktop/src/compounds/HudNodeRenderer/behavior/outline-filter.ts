/* @layer renderer-hud @kind logic */
import { OUTLINE_MAX_WIDTH, OUTLINE_STEPS } from './hud-node-style.constants';

const outlineFilter = (widthPx: number, color: string): string => {
  const width = Math.min(OUTLINE_MAX_WIDTH, Math.max(0, widthPx));
  if (width <= 0) return '';
  return OUTLINE_STEPS.map(([x, y]) => `drop-shadow(${x * width}px ${y * width}px 0 ${color})`).join(' ');
};

export { outlineFilter };
