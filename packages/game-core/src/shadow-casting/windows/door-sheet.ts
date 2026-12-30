/* @layer bridge-wasm @kind logic */
import type { DoorKind } from '@rotp/game-data';
import { hexColor } from './hex-color';
import { DOOR_DEEP, SHEET_CHANNELS, SPREAD_PX } from './windows.constants';
import type { LightSheet, OpenHole } from './windows.type';

const doorSheet = ({ color, strength }: DoorKind, { left, top, right, bottom, pixels }: OpenHole): LightSheet => {
  const width = right - left + 1 + SPREAD_PX * 2, height = bottom - top + 1 + SPREAD_PX * 2, light = hexColor(color);
  const values = new Float32Array(width * height * SHEET_CHANNELS), middle = (left + right) / 2, half = Math.max(1, (right - left) / 2);
  for (const { x, y } of pixels) {
    const near = (y - top) / Math.max(1, bottom - top), aside = (x - middle) / half;
    const power = strength * (DOOR_DEEP.power + (DOOR_DEEP.near - DOOR_DEEP.power) * near) * (1 - DOOR_DEEP.aside * aside * aside);
    const lit = light.map((channel, at) => channel * power * ((DOOR_DEEP.color[at] ?? 1) + (1 - (DOOR_DEEP.color[at] ?? 1)) * near));
    values.set([...lit, 1], ((y - top + SPREAD_PX) * width + x - left + SPREAD_PX) * SHEET_CHANNELS);
  }
  return { width, height, values };
};

export { doorSheet };
