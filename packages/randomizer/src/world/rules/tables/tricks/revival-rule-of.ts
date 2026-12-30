/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { compileRule } from '../../rule-eval';
import { all, option, seedIs } from '../../rule-node-build';
import { seedKey } from '../../seeded-price';
import { REVIVAL_REGIONS } from './revival-regions.constants';
import type { Rule, World } from '../../../world.type';

const revivalRuleOf = ({ options }: World, region: RegionId): Rule | undefined =>
  (options.tricks?.includes('bunny-revival') === true && REVIVAL_REGIONS.has(region)
    ? compileRule(all(option('tricks.bunny-revival', true), seedIs(seedKey.bunny('can-die'), true)))
    : undefined);

export { revivalRuleOf };
