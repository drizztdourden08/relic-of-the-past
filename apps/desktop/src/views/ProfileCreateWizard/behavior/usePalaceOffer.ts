/* @layer renderer-components @kind hook */
import { useText } from '@drizztdourden08/brock-react';
import { useSecondCartridgeRefresh } from '@app/hooks/useSecondCartridgeRefresh';
import { useSecondCartridgeStore } from '@app/stores/second-cartridge-store';
import type { ProfilePresetId } from '@app/views/DataManager/sub-components/profile-manager/profile-presets';
import { PALACE_DESCRIPTION } from '../ProfileCreateWizard.constants';
import type { PalaceOffer } from '../ProfileCreateWizard.type';
import { palaceBlockOf } from './palace-block-of';

const usePalaceOffer = (preset: ProfilePresetId): PalaceOffer => {
  const text = useText();
  useSecondCartridgeRefresh();
  const hasSupplement = useSecondCartridgeStore((state) => state.isImported);
  const block = palaceBlockOf({ hasSupplement, preset });
  return { available: block === null, note: text(block ?? PALACE_DESCRIPTION) };
};

export { usePalaceOffer };
