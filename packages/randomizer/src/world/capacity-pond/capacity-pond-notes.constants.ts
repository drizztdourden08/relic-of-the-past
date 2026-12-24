/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const CAPACITY_POND_NOTES = {
  off: msg('randomizer-world:pond.note.off'),
  forcedInPool: msg('randomizer-world:pond.note.forced-in-pool'),
  forcedInPoolRetro: msg('randomizer-world:pond.note.forced-in-pool-retro'),
  modeUnavailable: msg('randomizer-world:pond.note.mode-unavailable'),
  modeUnavailableRetro: msg('randomizer-world:pond.note.mode-unavailable-retro'),
  retroProjectiles: msg('randomizer-world:pond.note.retro-projectiles'),
} as const;

export { CAPACITY_POND_NOTES };
