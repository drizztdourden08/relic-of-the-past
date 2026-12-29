/* @layer renderer-app @kind logic */
import { checkIdOfLocation } from '@rotp/randomizer';
import type { CheckId } from '@rotp/game-data';
import { locationKeyOfApName } from '@app/game/online-names';

const checkIdOfApName = (name: string): CheckId | undefined => {
  const key = locationKeyOfApName(name);
  return key === undefined ? undefined : checkIdOfLocation(key);
};

export { checkIdOfApName };
