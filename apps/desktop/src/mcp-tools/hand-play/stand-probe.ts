/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import type { StandProbe } from './hand-play.type';

const standProbe = (core: DevCore, areaOrigin: Point): StandProbe => ({
  refusalAt: (at) => {
    const checked = devTeleport.checkPosition(core, { x: at.x - areaOrigin.x, y: at.y - areaOrigin.y });
    return checked.ok || checked.code !== TELEPORT_CODE.invalidPosition ? null : checked.reason;
  },
});

export { standProbe };
