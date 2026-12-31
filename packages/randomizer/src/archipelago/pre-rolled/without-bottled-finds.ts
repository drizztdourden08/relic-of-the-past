/* @layer shared-game @kind logic */
import { POND_INSTANCES, pondAskBottleContentKeyOf } from '../../world/pond';
import { bottleContentKeyOf } from '../../world/shops/shop-price-options';
import { CAUGHT_CONTENTS } from './without-bottled-finds.constants';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';

const KEYS: readonly string[] = CAUGHT_CONTENTS.flatMap((content) => [
  bottleContentKeyOf(content), ...POND_INSTANCES.map((pond) => pondAskBottleContentKeyOf(pond, content)),
]);

const withoutBottledFinds = (snapshot: RandomizerOptionsSnapshot): RandomizerOptionsSnapshot => ({
  ...snapshot, values: { ...snapshot.values, ...Object.fromEntries(KEYS.map((key) => [key, false])) },
});

export { withoutBottledFinds };
