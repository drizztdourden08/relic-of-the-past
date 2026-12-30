/* @layer shared-game-data @kind logic */
import { FLIPPED, MIRRORED, OUTDOOR_WINDOW_FILES } from './outdoor-windows.constants';
import type { OutdoorWindow } from './outdoor-windows.type';

const outdoorWindowsOf = (area: number): OutdoorWindow[] => {
  const file = Object.values(OUTDOOR_WINDOW_FILES)[0];
  return (file?.areas[area] ?? []).flatMap(([index, left, top, turn]) => {
    const drawing = file?.windows[index];
    return drawing ? [{ drawing, left, top, isMirrored: (turn & MIRRORED) > 0, isFlipped: (turn & FLIPPED) > 0 }] : [];
  });
};

export { outdoorWindowsOf };
