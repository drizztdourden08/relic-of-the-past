/* @layer bridge-wasm @kind types */
import type { SettleLinks, WarnBlock } from '@rotp/game-core';
import type { CheckId } from '@rotp/game-data';
import type { PlannedWrite } from '../writers';

interface LinkedRule {
  id: string;
  settle?: SettleLinks;
  warn?: WarnBlock;
}

interface ByteChange {
  before: number;
  after: number;
}

interface StoryBytes {
  step: number;
  flags: number;
  start: number;
  dark: number;
  uncleHome: boolean;
  asleep: boolean;
  withZelda: boolean;
  withOldMan: boolean;
}

interface LoadFault {
  code: string;
  fieldId: string;
  offset: number;
  holds: (story: StoryBytes) => boolean;
  repair: (story: StoryBytes) => readonly PlannedWrite[];
}

interface CapacityLimit {
  fieldId: string;
  upgradesFieldId: string;
  ladder: readonly number[];
}

interface FollowerEvent {
  checkId: CheckId;
  eventBit: number;
}

export type { ByteChange, CapacityLimit, FollowerEvent, LinkedRule, LoadFault, StoryBytes };
