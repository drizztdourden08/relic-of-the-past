/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { pendingGameSprites } from './pending-game-sprites';
import { pushGameSprites } from './push-game-sprites';

const pushPendingGameSprites = (module: EmscriptenModule): void => { pushGameSprites(module, pendingGameSprites.current); };

export { pushPendingGameSprites };
