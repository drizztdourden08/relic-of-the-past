/* @layer renderer-components @kind logic */
import type { HiddenPart, HiddenPartArgs } from './hidden-part.type';
import { sameSpot } from './same-spot';
import { solveValues } from './solve-values';
import { spotTests } from './spot-tests';
import { withShown } from './with-shown';

const hiddenPartAt = ({ layout, spot, kept, probe, scope }: HiddenPartArgs): HiddenPart | null => {
  const tests = spotTests(layout, spot);
  if (tests.length === 0) return null;
  const own = kept.find((place) => sameSpot(place, spot));
  const bare = withShown(layout, kept.filter((place) => place !== own));
  const place = own ?? [false, true]
    .map((dropsLists) => ({ ...spot, dropsLists }))
    .find((plan) => probe.isOpen(withShown(bare, [plan]), spot));
  const values = solveValues({
    tests, scope, settable: probe.numbers, accepts: (next) => probe.isOpen(bare, spot, next),
  });
  return { ...spot, isShown: own !== undefined, place: place ?? null, values };
};

export { hiddenPartAt };
