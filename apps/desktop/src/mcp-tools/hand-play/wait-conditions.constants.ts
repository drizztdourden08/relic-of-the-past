/* @layer renderer-app @kind constants */
import { devMemory, devTeleport, readGameState, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ITEM_POSE_RAM } from './hand-play.constants';

const WAIT_CONDITIONS: Readonly<Record<string, (core: DevCore) => boolean>> = {
  'play': (core) => devTeleport.playState(core).code === TELEPORT_CODE.ok,
  'dialogue': (core) => readGameState(core).dialogueOpen,
  'dialogue-closed': (core) => !readGameState(core).dialogueOpen,
  'transition-done': (core) => devTeleport.playState(core).code !== TELEPORT_CODE.transition,
  'item-text': (core) => devMemory.read(core, 'ram', ITEM_POSE_RAM) !== 0,
};

export { WAIT_CONDITIONS };
