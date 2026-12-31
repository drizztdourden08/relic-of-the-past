/* @layer packages @kind logic */
import type { RULE_HOOKS } from './hooks.constants';

type RuleHook = (typeof RULE_HOOKS)[number];

type RuleSettings = Readonly<Record<string, string | number | boolean>>;

type RuleLines = Readonly<Record<string, number>>;

type RuleRooms = Readonly<Record<string, number>>;

type RulePeople = Readonly<Record<string, number>>;

type RuleItems = Readonly<Record<string, number>>;

interface RulesBoxInput {
  module: WebAssembly.Module;
  code: string;
  seed: number;
  settings: RuleSettings;
  lines?: RuleLines;
  rooms?: RuleRooms;
  people?: RulePeople;
  items?: RuleItems;
  note?: string;
}

interface BoxInside {
  gameAt: number;
  exchangeAt: number;
  run: () => void;
  read: (name: string) => string;
  give: (name: string, text: string) => void;
}

interface SharedMemory { game: Uint8Array; exchange: Int32Array }

interface RuleWishes { hooks: RuleHook[]; sprites: number[] }

interface RuleCall { hook: RuleHook; value: number; about: number; frame: number; game: Uint8Array }

interface RuleMessage { name: string; value: unknown }

type RuleMove = readonly [kind: number, a: number, b: number, c: number];

type RuleStop = 'steps' | 'fault';

type RuleAnswer =
  | { ok: true; value: number; told: readonly RuleMessage[]; moves: readonly RuleMove[] }
  | { ok: false; why: RuleStop; text: string; line: number | null };

interface RulesBox {
  hooks: readonly RuleHook[];
  sprites: readonly number[];
  run: (call: RuleCall) => RuleAnswer;
  steps: () => number;
  note: () => string;
  change: (settings: RuleSettings) => void;
}

export type { BoxInside, RuleAnswer, RuleHook, RuleLines, RuleMessage, RuleMove, RuleItems, RulePeople, RuleRooms, RuleSettings, RulesBox, RulesBoxInput, RuleStop, RuleWishes, SharedMemory };
