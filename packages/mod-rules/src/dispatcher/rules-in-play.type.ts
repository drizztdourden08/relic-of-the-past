/* @layer packages @kind types */
import type { RuleHook, RuleSettings } from '../box/rules-box.type';
import type { HookDispatcherInput, RulesMemory } from './hook-dispatcher.type';

type RulesInPlayInput = Pick<HookDispatcherInput, 'sources' | 'game' | 'onStop' | 'onTold' | 'onMoves' | 'onLost'> & { frame: () => number };

interface RulesInPlay {
  open: (memory: RulesMemory['memory']) => void;
  notes: () => RulesMemory['memory'];
  pass: (hook: RuleHook, value: number, about: number) => number;
  tell: (hook: RuleHook, value: number, about: number) => void;
  takeOver: (about: number) => number;
  wanted: () => number;
  sprites: () => readonly number[];
  change: (modId: string, settings: RuleSettings) => void;
}

export type { RulesInPlay, RulesInPlayInput };
