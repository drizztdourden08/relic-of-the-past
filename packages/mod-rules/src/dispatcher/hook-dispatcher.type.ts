/* @layer packages @kind logic */
import type { RuleHook, RuleMessage, RuleMove, RulesBox, RuleStop } from '../box/rules-box.type';
import type { SeenGame } from './game-events.type';

interface ActiveRules {
  modId: string;
  box: RulesBox;
  allowed: readonly RuleHook[];
}

interface RuleFault { modId: string; why: RuleStop; text: string }

interface RulesMemory {
  frame: number;
  seen: SeenGame | null;
  memory: Readonly<Record<string, string>>;
}

interface HookDispatcherInput {
  order: readonly ActiveRules[];
  game: () => Uint8Array;
  kept?: Pick<RulesMemory, 'frame' | 'seen'>;
  onStop: (fault: RuleFault) => void;
  onTold: (modId: string, message: RuleMessage) => void;
  onMoves: (moves: readonly RuleMove[]) => void;
}

interface HookDispatcher {
  answer: (hook: number, value: number, about: number) => number;
  wanted: () => number;
  sprites: () => readonly number[];
  memory: () => RulesMemory;
}

export type { ActiveRules, HookDispatcher, HookDispatcherInput, RuleFault, RulesMemory };
