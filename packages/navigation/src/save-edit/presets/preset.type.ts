/* @layer bridge-wasm @kind types */
import type { ChangeRequest } from '@rotp/game-core';
import type { CheckId, CheckRecord, DungeonId, DungeonRecord, ItemId, Requirement } from '@rotp/game-data';
import type { FileState, PlannedWrite, WriteRefusal } from '../writers';

type LoadoutId = 'every-item' | 'starting-gear';

type PresetTarget =
  | { kind: 'dungeon-ready'; dungeonId: DungeonId }
  | { kind: 'dungeon-done'; dungeonId: DungeonId }
  | { kind: 'event-ready'; checkId: CheckId }
  | { kind: 'loadout'; loadoutId: LoadoutId };

type PlacedTarget = Exclude<PresetTarget, { kind: 'loadout' }>;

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

interface NeedsPlan {
  writes: readonly PlannedWrite[];
  refused: readonly PresetRefusal[];
}

interface PresetPlan {
  change: ChangeRequest;
  items: readonly ItemId[];
  checks: readonly CheckId[];
  dungeonsDone: readonly DungeonId[];
  refused: readonly PresetRefusal[];
}

type PresetStep = { check: CheckRecord } | { itemId: ItemId } | { dungeon: DungeonRecord };

interface PresetWork {
  scratch: Uint8Array;
  refused: PresetRefusal[];
  handled: Set<CheckId>;
}

interface Walk {
  state: FileState;
  steps: PresetStep[];
  seen: Set<string>;
}

type Visit = (walk: Walk, req: Requirement | undefined) => void;

type CountNeed = Extract<Requirement, { count: unknown }>['count'];

type ItemGrant = { sets: readonly (readonly [fieldId: string, value: number])[] } | { bottle: number };

type NativeGrant = readonly [receiveItemId: number, grant: ItemGrant];

type Granter = (scratch: Uint8Array, itemId: ItemId) => void;

type Loadout = (scratch: Uint8Array) => void;

interface PlayedCheck {
  sphere: number;
  check: CheckRecord;
}

interface SphereOrder {
  played: readonly PlayedCheck[];
  sphereOf: ReadonlyMap<CheckId, number>;
}

export type {
  CountNeed, FillMode, Granter, ItemGrant, Loadout, LoadoutId, NativeGrant, NeedsPlan, PlacedTarget, PlayedCheck, PresetGroup,
  PresetPlan, PresetRefusal, PresetRequest, PresetStart, PresetStep, PresetTarget, PresetWork, SavePreset, SphereOrder, Visit, Walk,
};
