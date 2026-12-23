/* @layer bridge-wasm @kind logic */
import type { SettleLinks } from '@rotp/game-core';
import { ALL_RULES } from './all-rules';

/** Every linked write the rules make for one edit. */
const settleLinks: SettleLinks = (block, writes) => ALL_RULES.flatMap(({ settle }) => settle?.(block, writes) ?? []);

export { settleLinks };
