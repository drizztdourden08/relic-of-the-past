/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const NEEDED_RUNG = {
  explosives: { rung: 1, reason: msg('randomizer-world:capacity.needs.bombs') },
  meter: { rung: 1, reason: msg('randomizer-world:capacity.needs.magic') },
} as const;

export { NEEDED_RUNG };
