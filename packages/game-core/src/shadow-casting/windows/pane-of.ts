/* @layer bridge-wasm @kind logic */
import { paneColor } from './pane-color';
import { ALCOVE, ROUND_ONES } from './windows.constants';
import type { LitPixels, PlacedWindow, WindowGround, WindowPane } from './windows.type';

const paneOf = ({ window: { drawing } }: PlacedWindow, lit: LitPixels, light: number, { area, heights, riseAt }: WindowGround): WindowPane | null => {
  if (drawing.faces !== 'south' || drawing.id.startsWith(ALCOVE) || lit.cells.length === 0) return null;
  const across = lit.cells.map((cell) => cell % area.width), down = lit.cells.map((cell) => Math.floor(cell / area.width));
  const left = Math.min(...across), right = Math.max(...across), top = Math.min(...down), bottom = Math.max(...down);
  const middle = Math.round((top + bottom) / 2) * area.width + Math.round((left + right) / 2);
  const foot = Math.min(area.height - 1, Math.round(Math.floor(middle / area.width) + riseAt(middle)));
  return {
    light, x: (left + right + 1) / 2, foot, ground: heights[Math.min(area.height - 1, foot + 2) * area.width + (middle % area.width)] ?? 0,
    half: (right - left + 1) / 2, low: Math.max(1, foot - bottom - 1), high: foot - top, isRound: ROUND_ONES.has(drawing.id),
    color: paneColor(lit, area), strength: lit.glow.strength,
  };
};

export { paneOf };
