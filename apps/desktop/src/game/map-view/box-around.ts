/* @layer renderer-lib @kind logic */
import type { MapBox } from '@app/compounds/HudMap';

const EMPTY: MapBox = { x: 0, y: 0, w: 64, h: 64 };

const boxAround = (boxes: readonly MapBox[]): MapBox => {
  if (boxes.length === 0) return EMPTY;
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x, y, w: Math.max(...boxes.map((box) => box.x + box.w)) - x, h: Math.max(...boxes.map((box) => box.y + box.h)) - y,
  };
};

export { boxAround };
