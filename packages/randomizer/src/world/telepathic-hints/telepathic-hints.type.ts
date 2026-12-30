/* @layer shared-game @kind types */
import type { CheckId } from '@rotp/game-data';
import type { Rng } from '../../rng';
import type { ItemKey } from '../item-ids';
import type { LocationKey } from '../location-key';
import type { FillWorld } from '../fill/fill-world.type';
import type { RandomizerOptionsSnapshot } from '../options.type';

type HintsMode = 'off' | 'on' | 'full';

type HintPair = readonly [first: CheckId, second: CheckId];

interface HintForeignItem {
  item: string;
  player?: string;
  game?: string;
}

type HintForeignPair = readonly [first: HintForeignItem | undefined, second: HintForeignItem | undefined];

type AwkwardHint =
  | { kind: 'place'; location: LocationKey }
  | { kind: 'pair'; locations: HintPair };

type HintContent =
  | { kind: 'place'; location: LocationKey; foreign?: HintForeignItem }
  | { kind: 'pair'; locations: HintPair; foreign?: HintForeignPair }
  | { kind: 'item'; location: LocationKey }
  | { kind: 'far'; item: string; place: string; player?: string; game?: string }
  | { kind: 'filler'; line: number }
  | { kind: 'sign'; mode: Exclude<HintsMode, 'off'> };

type TelepathicHint = HintContent & { messageId: number };

interface HintSources {
  seed: string;
  snapshot: RandomizerOptionsSnapshot;
  fillWorld: FillWorld;
  locations: Readonly<Record<LocationKey, ItemKey>>;
}

interface HintDraw {
  mode: Exclude<HintsMode, 'off'>;
  rng: Rng;
  spots: readonly number[];
  awkward: readonly AwkwardHint[];
  itemCount: number;
}

interface AwkwardSources {
  minigames: readonly LocationKey[];
  /** The places that keep their own item: nothing worth telling lies there. */
  settled: Pick<ReadonlyMap<LocationKey, unknown>, 'has'>;
}

interface HintPlan extends Omit<HintDraw, 'rng'> {
  sign: number;
  items: readonly ItemKey[];
  fillers: readonly number[];
}

interface HintPlanSources {
  seed: string;
  snapshot: RandomizerOptionsSnapshot;
  fillWorld: FillWorld;
  itemUniverse: readonly ItemKey[];
}

type ShownPlayerOf = (player: string) => string | undefined;

export type {
  AwkwardHint, AwkwardSources, HintContent, HintDraw, HintForeignItem, HintForeignPair, HintPair, HintPlan, HintPlanSources, HintSources, HintsMode,
  ShownPlayerOf, TelepathicHint,
};
