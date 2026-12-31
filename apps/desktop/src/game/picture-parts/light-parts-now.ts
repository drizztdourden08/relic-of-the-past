/* @layer renderer-lib @kind logic */
import type { LightSwitches } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { partIsOn } from './part-is-on';

const lightPartsNow = (): LightSwitches => ({
  sunShadows: partIsOn('sunShadows'), figureShadows: partIsOn('figureShadows'), feetLine: partIsOn('feetLine'), roomLight: partIsOn('roomLight'),
  litWindows: partIsOn('litWindows'), litDoorways: partIsOn('litDoorways'),
  roomWindows: partIsOn('roomWindows'), roomCorners: partIsOn('roomCorners'), addedLamps: partIsOn('addedLamps'),
  carriedLamps: partIsOn('carriedLamps'), magicLight: partIsOn('magicLight'), swordGlow: partIsOn('swordGlow'), realFire: partIsOn('realFire'), modernFire: liveSettingsNow()?.flameStyle === 'modern', darkWorldColors: partIsOn('darkWorldColors'), airLight: partIsOn('airLight'), cloudShades: partIsOn('cloudShadows'),
});

export { lightPartsNow };
