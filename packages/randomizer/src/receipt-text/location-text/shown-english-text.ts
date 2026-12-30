/* @layer shared-game @kind logic */
import { getCheck, standardNameOfCheck } from '@rotp/game-data';
import { isSlotKey } from '../../world/location-key';
import { englishName } from '../receipt-voice';
import type { LocationKey } from '../../world/location-key';
import type { ReceiptVoice } from '../receipt-voice';

const shownEnglishText = (key: LocationKey, { shown }: ReceiptVoice): string | undefined => {
  const name = isSlotKey(key) ? undefined : shown?.(key);
  return name === undefined ? undefined : englishName(standardNameOfCheck({ ...getCheck(key), name }));
};

export { shownEnglishText };
