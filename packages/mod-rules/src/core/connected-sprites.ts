/* @layer packages @kind logic */
import type { RulesCore } from './rules-core.type';

const connectedSprites = new WeakMap<RulesCore, readonly number[]>();

export { connectedSprites };
