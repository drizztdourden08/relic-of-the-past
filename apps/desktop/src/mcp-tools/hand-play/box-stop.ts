/* @layer renderer-app @kind logic */
import { readGameState } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';

const boxStop = (core: DevCore): 'dialogue' | 'menu' => (readGameState(core).dialogueOpen ? 'dialogue' : 'menu');

export { boxStop };
