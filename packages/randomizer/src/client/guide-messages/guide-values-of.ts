/* @layer bridge-wasm @kind logic */
import { dungeonText, locationTextOf } from '../../receipt-text/location-text';
import { numberedItemLabel } from '../../receipt-text/numbered-item-label';
import type { ReceiptVoice } from '../../receipt-text/receipt-voice';
import { itemKeyName } from '../../world/display-names/item-key-name';
import type { Placement } from '../../world/fill/placement.type';
import { ITEM } from '../../world/item-ids';
import { EASTERN_PALACE, GANONS_TOWER, ICE_ROD_CAVE } from './guide-places.constants';
import { pendantDungeonOf } from './pendant-dungeon-of';

const guideValuesOf = (placement: Placement, voice: ReceiptVoice): Readonly<Record<string, string>> => {
  const asksForPalace = placement.stats.storyGates.sahasrahla === 'easternPalace';
  const dungeon = asksForPalace ? EASTERN_PALACE : pendantDungeonOf(placement) ?? EASTERN_PALACE;
  return {
    pendant: numberedItemLabel(itemKeyName(ITEM.greenPendant), undefined, voice),
    item: numberedItemLabel(itemKeyName(ITEM.moonPearl), undefined, voice),
    book: numberedItemLabel(itemKeyName(ITEM.bookOfMudora), undefined, voice),
    dungeon: dungeonText(dungeon, voice),
    place: locationTextOf(ICE_ROD_CAVE, voice),
    tower: dungeonText(GANONS_TOWER, voice),
  };
};

export { guideValuesOf };
