/* @layer renderer-lib @kind logic */
import { placementHash } from '@rotp/run-record';
import { loadRandomizerPlacement } from '@app/randomizer-placement-io';

const racePlacementHash = async (profileId: string): Promise<string | null> => {
  const placement = await loadRandomizerPlacement(profileId);
  return placement === null ? null : placementHash(placement);
};

export { racePlacementHash };
