/* @layer renderer-app @kind logic */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { TeleportReport } from '@rotp/game-core';

const playNote = ({ code, advice }: TeleportReport): string | null =>
  (code === TELEPORT_CODE.ok ? null : `the game is not in normal play, so call again once it is: ${advice}`);

export { playNote };
