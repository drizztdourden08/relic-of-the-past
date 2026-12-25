/* @layer shared-game @kind types */
import type { CheckId } from '@rotp/game-data';
import type { ItemKey } from '../item-ids';
import type { LocationKey } from '../location-key';
import type { FillWorld } from '../fill/fill-world.type';
import type { RandomizerOptionsSnapshot } from '../options.type';

type HintsMode = 'off' | 'on' | 'full';

type HintPair = readonly [first: CheckId, second: CheckId];

type HintContent =
  | { kind: 'place'; location: LocationKey }
  | { kind: 'pair'; locations: HintPair }
  | { kind: 'item'; location: LocationKey }
  | { kind: 'filler'; line: number }
  | { kind: 'sign'; mode: Exclude<HintsMode, 'off'> };

type TelepathicHint = HintContent & { messageId: number };

interface HintSources {
  seed: string;
  snapshot: RandomizerOptionsSnapshot;
  fillWorld: FillWorld;
  locations: Readonly<Record<LocationKey, ItemKey>>;
}

export type { HintContent, HintPair, HintSources, HintsMode, TelepathicHint };
