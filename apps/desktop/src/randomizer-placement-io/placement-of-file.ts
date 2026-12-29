/* @layer renderer-lib @kind logic */
import type { Placement } from '@rotp/randomizer';
import { isStoredPlacement } from '@rotp/randomizer';
import type { PlacementFile } from './placement-file.type';

const placementOfFile = (raw: PlacementFile): Placement | null => {
  const { stamp, schema = stamp?.placementSchema, ...body } = raw;
  const stored = { ...body, schema };
  if (!isStoredPlacement(stored)) return null;
  const { schema: _schema, ...placement } = stored;
  return placement;
};

export { placementOfFile };
