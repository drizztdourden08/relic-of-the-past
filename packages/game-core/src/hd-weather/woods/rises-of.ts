/* @layer bridge-wasm @kind logic */
import { HIGHEST_RISE } from './woods.constants';

const risesOf = (ground: Uint8Array, width: number): Uint8Array => {
  const rise = new Uint8Array(ground.length);
  const isStanding = (at: number): boolean => at >= 0 && at < ground.length && ground[at] === 0;
  for (let at = ground.length - 1; at >= 0; at -= 1) {
    const isGap = isStanding(at - width) && isStanding(at + width);
    if (isStanding(at) || isGap) rise[at] = Math.min(HIGHEST_RISE, (rise[at + width] ?? 0) + 1);
  }
  return rise;
};

export { risesOf };
