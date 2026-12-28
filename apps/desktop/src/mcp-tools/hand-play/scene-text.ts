/* @layer renderer-app @kind logic */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { heldBy } from './held-by';
import { isWallmasterHold } from './is-wallmaster-hold';
import { HELD_BY_WALLMASTER, SCENE_HINT } from './scene-text.constants';

const sceneText = (core: DevCore, { code, advice }: TeleportReport): string | null => {
  if (code === TELEPORT_CODE.dialogOrMenu || code === TELEPORT_CODE.linkDead) return advice;
  if (isWallmasterHold(core)) return HELD_BY_WALLMASTER;
  const scene = heldBy(core);
  if (scene) return `Link is held by ${scene}: ${SCENE_HINT}`;
  return code === TELEPORT_CODE.ok ? null : advice;
};

export { sceneText };
