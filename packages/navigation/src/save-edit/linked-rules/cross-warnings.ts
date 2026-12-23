/* @layer bridge-wasm @kind logic */
import type { WarnBlock } from '@rotp/game-core';
import { ALL_RULES } from './all-rules.constants';

const crossWarnings: WarnBlock = (block) => ALL_RULES.flatMap(({ warn }) => warn?.(block) ?? []);

export { crossWarnings };
