/* @layer bridge-wasm @kind logic */
import { isLifted } from '../../seasons/carried-plants';
import { LINK_KIND } from '../../seasons/season-movers';
import { CAP, PLANT } from './snow-cap.constants';
import type { ToppedCasts, Topping } from './snow-cap.type';

const toppingsOf = ({ casts, cap, amount }: ToppedCasts): readonly Topping[] => casts.map((cast) => {
  if (isLifted(cast)) return [PLANT.depth * amount, cast.top + PLANT.rows];
  return cast.kind === LINK_KIND ? [cap, cast.top + CAP.rows] : [0, 0];
});

export { toppingsOf };
