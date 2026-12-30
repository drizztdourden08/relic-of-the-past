/* @layer bridge-wasm @kind logic */
import type { OutdoorDoor } from '@rotp/game-data';
import { hexColor } from './hex-color';
import { DOOR_STEP, DOOR_WAY, SHEET_CHANNELS } from './windows.constants';
import type { LightSheet, OpenHole, PatchSize } from './windows.type';

const waySheet = ({ kind, way }: OutdoorDoor, { left, right, bottom }: OpenHole, size: PatchSize, at: { x: number; y: number }): LightSheet => {
  const values = new Float32Array(size.width * size.height * SHEET_CHANNELS), light = hexColor(kind.color);
  const { width, length } = way ?? { width: right - left + 1 + DOOR_STEP.wider * 2, length: DOOR_STEP.length };
  const { share, fade, softSide } = way ? DOOR_WAY : DOOR_STEP, first = Math.round((left + right + 1 - width) / 2);
  for (let cell = 0; cell < width * length; cell += 1) {
    const across = cell % width, down = Math.floor(cell / width), aside = Math.min(across, width - 1 - across);
    const power = kind.strength * share * (1 - down / length) ** fade * Math.min(1, (aside + 1) / softSide);
    const place = (bottom + 1 + down - at.y) * size.width + first + across - at.x;
    values.set([...light.map((channel) => channel * power), 0], place * SHEET_CHANNELS);
  }
  return { ...size, values };
};

export { waySheet };
