/* @layer bridge-wasm @kind logic */
import type { WarnBlock } from '@rotp/game-core';
import { ALL_RULES } from './all-rules';

/** Every state the rules mark as one the game would not leave. A warning never stops a save. */
const crossWarnings: WarnBlock = (block) => ALL_RULES.flatMap(({ warn }) => warn?.(block) ?? []);

export { crossWarnings };
