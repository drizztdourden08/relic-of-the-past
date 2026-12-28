/* @layer renderer-lib @kind logic */
import type { Placement } from '@rotp/randomizer';
import { loadRandomizerState } from '../storage/profile-data-store';
import { isStoredPlacement } from '@rotp/randomizer';
import type { PlacementFile } from './placement-file.type';

const loadRandomizerPlacement = async (profileId: string): Promise<Placement | null> => {
  const raw = (await loadRandomizerState(profileId)) as PlacementFile | null;
  if (raw === null || typeof raw !== 'object') return null;
  const { stamp, schema = stamp?.placementSchema, ...body } = raw;
  const stored = { ...body, schema };
  if (!isStoredPlacement(stored)) return null;
  const { schema: _schema, ...placement } = stored;
  return placement;
};

export { loadRandomizerPlacement };
