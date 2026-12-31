/* @layer bridge-wasm @kind logic */
import { LONGEST_RAMP } from '../../height-scene';
import type { ScenePiece } from '../../height-scene';
import { rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';

const sideStrips = ({ sides: { left, right, top, bottom }, scene: { width, height } }: ScenePiece, part: Rect): readonly Rect[] => {
  const strips: Rect[] = [
    ...(left ? [{ left: 0, top: 0, right: LONGEST_RAMP, bottom: height }] : []), ...(right ? [{ left: width - LONGEST_RAMP, top: 0, right: width, bottom: height }] : []),
    ...(top ? [{ left: 0, top: 0, right: width, bottom: LONGEST_RAMP }] : []), ...(bottom ? [{ left: 0, top: height - LONGEST_RAMP, right: width, bottom: height }] : []),
  ];
  return strips.flatMap((strip) => rectShared(strip, part) ?? []);
};

export { sideStrips };
