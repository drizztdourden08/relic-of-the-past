/* @layer packages @kind logic */
import type { RuleHook, RuleMessage, RulesBox, RuleStop } from '../box/rules-box.type';

interface ActiveRules {
  modId: string;
  box: RulesBox;
  allowed: readonly RuleHook[];
}

interface RuleFault { modId: string; why: RuleStop; text: string }

interface HookDispatcherInput {
  order: readonly ActiveRules[];
  game: () => Uint8Array;
  frame?: number;
  onStop: (fault: RuleFault) => void;
  onTold: (modId: string, message: RuleMessage) => void;
}

interface HookDispatcher {
  answer: (hook: number, value: number, about: number) => number;
  wanted: () => number;
  sprites: () => readonly number[];
  frame: () => number;
  notes: () => Readonly<Record<string, string>>;
}

export type { ActiveRules, HookDispatcher, HookDispatcherInput, RuleFault };
