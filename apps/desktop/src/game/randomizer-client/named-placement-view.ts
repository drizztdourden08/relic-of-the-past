/* @layer bridge-wasm @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { buildPlacementView, checkIdOfLocation, isForeignItem, virtualCheckIdOf } from '@rotp/randomizer';
import type { ForeignOwners, LocationKey, Placement, PlacementView } from '@rotp/randomizer';
import { foreignItemText } from '../record-text/foreign-item-text';

const namedPlacementView = (placement: Placement | null, owners: ForeignOwners | undefined, text: (value: Text) => string): PlacementView => {
  const view = buildPlacementView(placement, owners);
  if (placement === null) return view;
  const foreignByCheck: PlacementView['foreignByCheck'] = new Map();
  for (const [name, item] of Object.entries(placement.locations)) {
    if (!isForeignItem(item)) continue;
    const location = name as LocationKey;
    foreignByCheck.set(checkIdOfLocation(location) ?? virtualCheckIdOf(location), text(foreignItemText(owners?.[location])));
  }
  return { ...view, foreignByCheck };
};

export { namedPlacementView };
