/* @layer bridge-wasm @kind logic */
import type { OutdoorDoor } from '@rotp/game-data';
import { hexColor } from './hex-color';
import { DOOR_WAY, SHEET_CHANNELS } from './windows.constants';
import type { LightSheet, OpenHole, PatchSize } from './windows.type';

const waySheet = ({ kind, way }: OutdoorDoor, { left, right, bottom }: OpenHole, size: PatchSize, at: { x: number; y: number }): LightSheet => {
  const values = new Float32Array(size.width * size.height * SHEET_CHANNELS);
  if (!way) return { ...size, values };
  const light = hexColor(kind.color), first = Math.round((left + right + 1 - way.width) / 2);
  for (let cell = 0; cell < way.width * way.length; cell += 1) {
    const across = cell % way.width, down = Math.floor(cell / way.width), aside = Math.min(across, way.width - 1 - across);
    const power = kind.strength * (1 - down / way.length) ** DOOR_WAY.fade * Math.min(1, (aside + 1) / DOOR_WAY.softSide);
    const place = (bottom + 1 + down - at.y) * size.width + first + across - at.x;
    values.set([...light.map((channel) => channel * power * DOOR_WAY.share), 0], place * SHEET_CHANNELS);
  }
  return { ...size, values };
};

export { waySheet };
