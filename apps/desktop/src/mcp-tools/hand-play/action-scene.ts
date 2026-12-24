/* @layer renderer-app @kind logic */
import { devTeleport, readGameState, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { ActionScene } from './action-scene.type';
import { linkStatus } from './link-status';
import { screenKey } from './screen-key';
import { showsPickup } from './shows-pickup';

const actionScene = (core: DevCore): ActionScene => {
  const report = devTeleport.playState(core);
  return {
    key: screenKey(report),
    world: report.world,
    changing: report.code === TELEPORT_CODE.transition,
    dialogueOpen: readGameState(core).dialogueOpen,
    carrying: linkStatus(core).carrying,
    pickup: showsPickup(core),
  };
};

export { actionScene };
