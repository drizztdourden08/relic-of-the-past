/* @layer renderer-app @kind constants */
import { devTeleport, readGameState, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { isAsleep } from './is-asleep';
import { showsPickup } from './shows-pickup';

const WAIT_CONDITIONS: Readonly<Record<string, (core: DevCore) => boolean>> = {
  'play': (core) => devTeleport.playState(core).code === TELEPORT_CODE.ok && !isAsleep(core),
  'dialogue': (core) => readGameState(core).dialogueOpen,
  'dialogue-closed': (core) => !readGameState(core).dialogueOpen,
  'transition-done': (core) => devTeleport.playState(core).code !== TELEPORT_CODE.transition,
  'item-text': showsPickup,
};

export { WAIT_CONDITIONS };
