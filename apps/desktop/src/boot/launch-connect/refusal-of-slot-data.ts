/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { AP_WORLD_VERSION } from '@rotp/randomizer';

/** Why this app cannot play the room, from the slot data it could not use. */
const refusalOfSlotData = (raw: unknown): Text => {
  const { worldVersion } = (raw ?? {}) as { worldVersion?: unknown };
  if (typeof worldVersion !== 'string' || worldVersion === AP_WORLD_VERSION) return msg('randomizer:notice.refused.slot-data');
  return msg('randomizer:notice.refused.world-version', { world: worldVersion, app: AP_WORLD_VERSION });
};

export { refusalOfSlotData };
