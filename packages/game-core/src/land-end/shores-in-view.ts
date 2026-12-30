/* @layer bridge-wasm @kind logic */
import type { LandPlace, ShoreBox } from './land-end.type';

const shoresInView = (lands: readonly LandPlace[], [left, top]: readonly [x: number, y: number]): ShoreBox[] =>
  lands.map(({ home, width, height }): ShoreBox => [home[0] - left, home[1] - top, home[0] - left + width, home[1] - top + height]);

export { shoresInView };
