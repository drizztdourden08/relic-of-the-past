/* @layer bridge-wasm @kind logic */
import type { OutdoorWindow } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { drawnColor } from './drawn-color';
import { hexColor } from './hex-color';
import { litPixels } from './lit-pixels';
import { SHEET_CHANNELS, SKY, SPREAD_PX, WARM } from './windows.constants';
import type { LightSheet } from './windows.type';

const windowSheet = (window: OutdoorWindow, area: AreaPixels): LightSheet => {
  const width = window.drawing.width + SPREAD_PX * 2, height = window.drawing.height + SPREAD_PX * 2;
  const values = new Float32Array(width * height * SHEET_CHANNELS);
  for (const { glow, cells } of litPixels(window)) {
    const fixed = glow.color === 'drawing' ? null : hexColor({ warm: WARM, sky: SKY }[glow.color as string] ?? glow.color);
    for (const { x, y } of cells) {
      const color = fixed ?? drawnColor(area, (window.top + y) * area.width + window.left + x);
      values.set([...color.map((share) => share * glow.strength), 1], ((y + SPREAD_PX) * width + x + SPREAD_PX) * SHEET_CHANNELS);
    }
  }
  return { width, height, values };
};

export { windowSheet };
