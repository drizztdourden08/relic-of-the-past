/* @layer bridge-wasm @kind logic */
import { getModule, isCoreReady } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';

const runningModule = (): EmscriptenModule | null => (isCoreReady() ? getModule() : null);

export { runningModule };
