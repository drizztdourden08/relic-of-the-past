/* @layer renderer-components @kind hook */
import { useSettings, useText } from '@drizztdourden08/brock-react';
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { AppSettings } from '@app/settings.type';
import type { ProfilePresetId } from '@app/views/DataManager/sub-components/profile-manager/profile-presets';
import { useGbaAvailability } from '@app/views/ProfileHub/sub-components/gba-settings/behavior/useGbaAvailability';
import { PALACE_DESCRIPTION } from '../ProfileCreateWizard.constants';
import type { PalaceOffer } from '../ProfileCreateWizard.type';
import { palaceBlockOf } from './palace-block-of';

const usePalaceOffer = (preset: ProfilePresetId): PalaceOffer => {
  const text = useText();
  const { settings } = useSettings<AppSettings>();
  const { hasSupplement } = useGbaAvailability();
  const block = palaceBlockOf({ hasSupplement, experimental: experimentalFeaturesEnabled(settings), preset });
  return { available: block === null, note: text(block ?? PALACE_DESCRIPTION) };
};

export { usePalaceOffer };
