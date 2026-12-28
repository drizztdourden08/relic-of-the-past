/* @layer renderer-app @kind logic */
import { extraDungeonOn } from '@rotp/features';
import { liveSettingsNow } from '@rotp/game-core';
import { FOUR_SWORD_PALACE_KEY, normalizeRandomizerOptions } from '@rotp/randomizer';
import type { RotpSlotData } from '@rotp/randomizer';
import { PALACE_OFF_MESSAGE, SLOT_OPTIONS_SCHEMA } from './rotp-ap-palace-refusal.constants';

const rotpApPalaceRefusal = ({ options }: RotpSlotData): string | null => {
  const { values } = normalizeRandomizerOptions({ schema: SLOT_OPTIONS_SCHEMA, values: options });
  const settings = liveSettingsNow();
  const palaceMissing = values[FOUR_SWORD_PALACE_KEY] === true && (settings === null || !extraDungeonOn(settings));
  return palaceMissing ? PALACE_OFF_MESSAGE : null;
};

export { rotpApPalaceRefusal };
