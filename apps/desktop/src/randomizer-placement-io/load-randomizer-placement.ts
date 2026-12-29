/* @layer renderer-lib @kind logic */
import type { Placement } from '@rotp/randomizer';
import { loadRandomizerState } from '../storage/profile-data-store';
import type { PlacementFile } from './placement-file.type';
import { placementOfFile } from './placement-of-file';

const loadRandomizerPlacement = async (profileId: string): Promise<Placement | null> => {
  const raw = (await loadRandomizerState(profileId)) as PlacementFile | null;
  return raw === null || typeof raw !== 'object' ? null : placementOfFile(raw);
};

export { loadRandomizerPlacement };
