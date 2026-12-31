/* @layer packages @kind constants */
import type { RuleHook } from '../box/rules-box.type';
import { HOOK_BITS } from './hook-bits.constants';

const HOOK_OF_BIT = new Map((Object.entries(HOOK_BITS) as [RuleHook, number][]).map(([hook, bit]) => [bit, hook]));

export { HOOK_OF_BIT };
