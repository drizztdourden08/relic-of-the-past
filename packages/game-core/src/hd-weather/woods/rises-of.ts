/* @layer bridge-wasm @kind logic */
import { HALF_STEPS, HIGHEST_RISE, IS_HOME_GROUND, WIDEST_CHINK } from './woods.constants';

const risesOf = (ground: Uint8Array, width: number): Uint8Array => {
  const rise = new Uint8Array(ground.length), chinks = new Uint8Array(width), highest = HIGHEST_RISE * HALF_STEPS;
  const stand = (at: number, chink: number): void => {
    const foot = chink > WIDEST_CHINK ? 0 : rise[at + (chink + 1) * width] ?? 0, bridged = chink > WIDEST_CHINK ? 0 : chink;
    for (let up = 0; up <= bridged; up += 1) rise[at + up * width] = Math.min(highest, foot + (bridged + 1 - up) * HALF_STEPS);
  };
  for (let at = ground.length - 1; at >= 0; at -= 1) {
    const kind = ground[at] ?? 0, x = at % width, chink = chinks[x] ?? 0;
    if (kind === 0) {
      stand(at, chink);
      chinks[x] = 0;
    } else chinks[x] = kind === IS_HOME_GROUND ? WIDEST_CHINK + 1 : Math.min(WIDEST_CHINK + 1, chink + 1);
  }
  return rise;
};

export { risesOf };
