/* @layer renderer-app @kind constants */
import { TELEPORT_CODE } from '@rotp/game-core';

const AXIS_BUTTONS = {
  x: { back: 'Left', forth: 'Right' },
  y: { back: 'Up', forth: 'Down' },
} as const;

const CUT_CODES: ReadonlySet<number> = new Set([TELEPORT_CODE.dialogOrMenu, TELEPORT_CODE.transition, TELEPORT_CODE.linkDead]);

export { AXIS_BUTTONS, CUT_CODES };
