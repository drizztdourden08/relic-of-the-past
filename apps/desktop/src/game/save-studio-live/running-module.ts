/* @layer bridge-wasm @kind logic */
import { getModule, isCoreReady } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';

/** The module of the game the player runs, or null while none is up. */
const runningModule = (): EmscriptenModule | null => (isCoreReady() ? getModule() : null);

export { runningModule };
