/* @layer renderer-lib @kind logic */
import { isPicturePartOn } from '@rotp/features';
import type { PicturePart } from '@rotp/features';
import { liveSettingsNow } from '@app/game/live-settings';

const partIsOn = (part: PicturePart): boolean => {
  const settings = liveSettingsNow();
  return settings === null || isPicturePartOn(settings, part);
};

export { partIsOn };
