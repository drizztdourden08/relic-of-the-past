/* @layer bridge-wasm @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { buildPlacementView, checkIdOfLocation, isForeignItem, isUnrecordedItem, virtualCheckIdOf } from '@rotp/randomizer';
import type { ForeignOwners, LocationKey, Placement } from '@rotp/randomizer';
import { foreignItemText } from '../record-text/foreign-item-text';
import { itemKeyText } from '../record-text/item-key-text';
import { unrecordedItemPicture } from '../record-text/unrecorded-item-picture';
import type { NamedPlacementView } from './named-placement-view.type';

const namedPlacementView = (placement: Placement | null, owners: ForeignOwners | undefined, text: (value: Text) => string): NamedPlacementView => {
  const view = buildPlacementView(placement, owners);
  const foreignByCheck: NamedPlacementView['foreignByCheck'] = new Map();
  const pictureByCheck: NamedPlacementView['pictureByCheck'] = new Map();
  if (placement === null) return { ...view, pictureByCheck };
  for (const [name, item] of Object.entries(placement.locations)) {
    const isForeign = isForeignItem(item);
    if (!isForeign && !isUnrecordedItem(item)) continue;
    const location = name as LocationKey;
    const checkId = checkIdOfLocation(location) ?? virtualCheckIdOf(location);
    foreignByCheck.set(checkId, isForeign ? text(foreignItemText(owners?.[location])) : itemKeyText(item));
    const picture = isForeign ? undefined : unrecordedItemPicture(item);
    if (picture !== undefined) pictureByCheck.set(checkId, picture);
  }
  return { ...view, foreignByCheck, pictureByCheck };
};

export { namedPlacementView };
