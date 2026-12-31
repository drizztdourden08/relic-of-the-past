/* @layer renderer-app @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { getModule, isExtraDungeonAvailable, liveSettingsNow } from '@rotp/game-core';
import { gbaNeedsCartridge, gbaOfSeed, normalizeRandomizerOptions } from '@rotp/randomizer';
import type { RotpSlotData } from '@rotp/randomizer';
import { GBA_FILES_MISSING, GBA_VANILLA_SAFE } from '@app/game/seed-gba/seed-gba.constants';
import { SLOT_OPTIONS_SCHEMA } from './rotp-ap-palace-refusal.constants';

const rotpApGbaRefusal = ({ options }: RotpSlotData): Message | null => {
  const { values } = normalizeRandomizerOptions({ schema: SLOT_OPTIONS_SCHEMA, values: options });
  const gba = gbaOfSeed('', values);
  if (gba === undefined) return null;
  if (liveSettingsNow()?.vanillaSafe === true) return GBA_VANILLA_SAFE;
  return getModule() !== null && gbaNeedsCartridge(gba) && !isExtraDungeonAvailable() ? GBA_FILES_MISSING : null;
};

export { rotpApGbaRefusal };
