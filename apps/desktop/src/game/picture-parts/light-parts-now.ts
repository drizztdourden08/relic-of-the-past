/* @layer renderer-lib @kind logic */
import type { LightSwitches } from '@rotp/game-core';
import { partIsOn } from './part-is-on';

const lightPartsNow = (): LightSwitches => ({
  figureShadows: partIsOn('figureShadows'), litWindows: partIsOn('litWindows'), litDoorways: partIsOn('litDoorways'),
  roomWindows: partIsOn('roomWindows'), roomCorners: partIsOn('roomCorners'), addedLamps: partIsOn('addedLamps'),
  carriedLamps: partIsOn('carriedLamps'), magicLight: partIsOn('magicLight'), airLight: partIsOn('airLight'), cloudShades: partIsOn('cloudShadows'),
});

export { lightPartsNow };
