/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '../../live-settings/live-settings-now';
import type { RoomFix } from '../../shadow-casting-types';

const hidesBeyond = ({ keepsSurround = false }: RoomFix = {}): boolean => {
  const settings = liveSettingsNow();
  return settings?.hideSpaceBeyondWalls === true && !settings.vanillaSafe && !keepsSurround;
};

export { hidesBeyond };
