/* @layer shared-game @kind types */
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { TelepathicHint } from '../../world/telepathic-hints';

type HintOf<K extends TelepathicHint['kind']> = Extract<TelepathicHint, { kind: K }>;

type PlacedItems = Readonly<Record<LocationKey, ItemKey>>;

export type { HintOf, PlacedItems };
