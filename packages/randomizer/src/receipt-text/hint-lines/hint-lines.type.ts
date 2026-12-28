/* @layer shared-game @kind types */
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { ShownPlayerOf, TelepathicHint } from '../../world/telepathic-hints';
import type { ReceiptVoice } from '../receipt-voice';

type HintOf<K extends TelepathicHint['kind']> = Extract<TelepathicHint, { kind: K }>;

type PlacedItems = Readonly<Record<LocationKey, ItemKey>>;

interface HintLineSources {
  items: PlacedItems;
  voice: ReceiptVoice;
  shownPlayerOf?: ShownPlayerOf;
}

export type { HintLineSources, HintOf, PlacedItems };
