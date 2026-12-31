/* @layer renderer-app @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { getModule, isExtraDungeonAvailable, liveSettingsNow } from '@rotp/game-core';
import { FOUR_SWORD_PALACE_KEY, normalizeRandomizerOptions } from '@rotp/randomizer';
import type { RotpSlotData } from '@rotp/randomizer';
import { PALACE_FILES_MISSING, PALACE_VANILLA_SAFE } from '@app/game/seed-palace/seed-palace.constants';
import { SLOT_OPTIONS_SCHEMA } from './rotp-ap-palace-refusal.constants';

const rotpApPalaceRefusal = ({ options }: RotpSlotData): Message | null => {
  const { values } = normalizeRandomizerOptions({ schema: SLOT_OPTIONS_SCHEMA, values: options });
  if (values[FOUR_SWORD_PALACE_KEY] !== true) return null;
  if (liveSettingsNow()?.vanillaSafe === true) return PALACE_VANILLA_SAFE;
  return getModule() !== null && !isExtraDungeonAvailable() ? PALACE_FILES_MISSING : null;
};

export { rotpApPalaceRefusal };
