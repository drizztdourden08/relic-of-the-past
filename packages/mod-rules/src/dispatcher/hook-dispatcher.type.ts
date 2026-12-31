/* @layer packages @kind types */
import type { RuleHook, RuleMessage, RuleMove, RulesBox, RuleSettings, RuleStop } from '../box/rules-box.type';
import type { SeenGame } from './game-events.type';

interface RulesSource {
  modId: string;
  allowed: readonly RuleHook[];
  open: (note: string | undefined) => RulesBox;
}

interface ActiveRules extends RulesSource { box: RulesBox }

interface RuleFault { modId: string; why: RuleStop; text: string }

interface RulesMemory {
  frame: number;
  seen: SeenGame | null;
  memory: Readonly<Record<string, string>>;
}

interface RowsInput {
  sources: readonly RulesSource[];
  memory: Readonly<Record<string, string>>;
  onFault: (modId: string, text: string) => void;
}

interface HookDispatcherInput {
  sources: readonly RulesSource[];
  game: () => Uint8Array;
  kept: RulesMemory | null;
  memoryOfFile: (checksum: number) => RulesMemory | null;
  onSaved: (checksum: number, memory: RulesMemory) => void;
  onStop: (fault: RuleFault) => void;
  onTold: (modId: string, message: RuleMessage) => void;
  onMoves: (moves: readonly RuleMove[]) => number;
  onLost?: (modId: string, count: number) => void;
}

interface HookDispatcher {
  answer: (hook: number, value: number, about: number) => number;
  wanted: () => number;
  sprites: () => readonly number[];
  memory: () => RulesMemory;
  restore: (kept: RulesMemory | null) => void;
  change: (modId: string, settings: RuleSettings) => void;
}

export type { ActiveRules, HookDispatcher, HookDispatcherInput, RowsInput, RuleFault, RulesMemory, RulesSource };
