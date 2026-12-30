/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { buildOptionsSnapshot, stuckDungeonsOf } from '@rotp/randomizer';
import type { OptionValue } from '@rotp/randomizer';
import {
  probeDeliverableNpcLocations, probeDeliverablePondLocations, probeDeliverableWorldLocations,
} from '@app/game/randomizer-client';

const prizeRefusalOf = (values: Readonly<Record<string, OptionValue>>, seed: string): Text | null => {
  const dungeons = stuckDungeonsOf({
    seed,
    snapshot: buildOptionsSnapshot(values),
    deliverable: {
      npc: probeDeliverableNpcLocations(), capacity: probeDeliverablePondLocations(), world: probeDeliverableWorldLocations(),
    },
  });
  return dungeons === '' ? null : msg('randomizer-world:block.prizes.problem.stuck', { dungeons });
};

export { prizeRefusalOf };
