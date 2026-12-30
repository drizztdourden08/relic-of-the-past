/* @layer bridge-wasm @kind logic */
import type { DoorKind } from '@rotp/game-data';
import { hexColor } from './hex-color';
import { DOOR_INSIDE, SHEET_CHANNELS } from './windows.constants';
import type { LightSheet, OpenHole, PatchSize } from './windows.type';

const between = (from: number, to: number, value: number): number => {
  const share = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
};

const lightAt = (down: number, aside: number): number => {
  const { back, room, roomFull, floor, floorFrom, floorSoft, frame, narrow } = DOOR_INSIDE;
  const inside = between(0, frame, aside), toBack = Math.min(1, Math.max(0, (1 - down) / (1 - floorFrom)));
  const ground = between(floorFrom, floorFrom + floorSoft, down) * between(toBack * narrow, toBack * narrow + 0.12, aside);
  return back + (room * between(0, roomFull, down) + floor * ground) * inside;
};

const doorSheet = ({ color, strength }: DoorKind, { left, top, right, bottom, pixels }: OpenHole, size: PatchSize, at: { x: number; y: number }): LightSheet => {
  const { pale, palest, amber } = DOOR_INSIDE, light = hexColor(color), cream = hexColor(pale), across = right - left + 1;
  const values = new Float32Array(size.width * size.height * SHEET_CHANNELS);
  for (const { x, y } of pixels) {
    const power = lightAt((y - top) / Math.max(1, bottom - top), (Math.min(x - left, right - x) + 0.5) / across);
    const lit = light.map((channel, index) => {
      const near = channel + ((cream[index] ?? 1) - channel) * power * palest;
      return near * power * strength * ((amber[index] ?? 1) + (1 - (amber[index] ?? 1)) * power);
    });
    values.set([...lit, 0], ((y - at.y) * size.width + x - at.x) * SHEET_CHANNELS);
  }
  return { ...size, values };
};

export { doorSheet };
