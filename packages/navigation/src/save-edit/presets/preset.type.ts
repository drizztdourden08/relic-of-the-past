/* @layer bridge-wasm @kind types */
import type { NewChange } from '@rotp/game-core';
import type { CheckId, CheckRecord, DungeonId, DungeonRecord, ItemId } from '@rotp/game-data';
import type { WriteRefusal } from '../writers';

type LoadoutId = 'every-item' | 'starting-gear';

type PresetTarget =
  | { kind: 'dungeon-ready'; dungeonId: DungeonId }
  | { kind: 'dungeon-done'; dungeonId: DungeonId }
  | { kind: 'event-ready'; checkId: CheckId }
  | { kind: 'loadout'; loadoutId: LoadoutId };

/** A target with a place in the run: every one but a loadout. */
type PlacedTarget = Exclude<PresetTarget, { kind: 'loadout' }>;

/** Where a preset starts: the file as it is, or a new game, with or without the file's counters and deaths. */
type PresetStart = 'file' | 'empty' | 'empty-kept';

type FillMode = 'as-played' | 'minimal';

type PresetGroup = 'light' | 'dark' | 'story' | 'loadout';

interface SavePreset {
  id: string;
  target: PresetTarget;
  group: PresetGroup;
  nameKey: string;
}

interface PresetRequest {
  target: PresetTarget;
  mode: FillMode;
  block: Uint8Array;
  start?: PresetStart;
}

interface PresetRefusal {
  checkId: CheckId;
  refusal: WriteRefusal;
}

interface PresetPlan {
  change: NewChange;
  items: readonly ItemId[];
  checks: readonly CheckId[];
  dungeonsDone: readonly DungeonId[];
  refused: readonly PresetRefusal[];
}

/** One thing a preset does to the file: collect a check with its items, hand over one item, or clear a dungeon. */
type PresetStep = { check: CheckRecord } | { itemId: ItemId } | { dungeon: DungeonRecord };

/** The working copy of a plan, the checks it could not write and the ones it has dealt with. */
interface PresetWork {
  scratch: Uint8Array;
  refused: PresetRefusal[];
  handled: Set<CheckId>;
}

/** What a file holds, as the requirement rules read it. */
interface FileState {
  inventory: ReadonlySet<ItemId>;
  completed: ReadonlySet<CheckId>;
}

/** What one item writes: fields raised to a value, or a bottle with its contents. */
type ItemGrant = { sets: readonly (readonly [fieldId: string, value: number])[] } | { bottle: number };

type Granter = (scratch: Uint8Array, itemId: ItemId) => void;

type Loadout = (scratch: Uint8Array) => void;

interface PlayedCheck {
  sphere: number;
  check: CheckRecord;
}

/** The checks of a normal run in the order the logic collects them, and the round each one falls in. */
interface SphereOrder {
  played: readonly PlayedCheck[];
  sphereOf: ReadonlyMap<CheckId, number>;
}

export type {
  FileState, FillMode, Granter, ItemGrant, Loadout, LoadoutId, PlacedTarget, PlayedCheck, PresetGroup, PresetPlan, PresetRefusal,
  PresetRequest, PresetStart, PresetStep, PresetTarget, PresetWork, SavePreset, SphereOrder,
};
