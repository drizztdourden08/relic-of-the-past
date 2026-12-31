/* @layer renderer-app @kind logic */
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { Profile } from '@app/profiles/types';
import type { AppSettings } from '@app/settings.type';
import { isWithoutMods } from '@app/launch-flags/is-without-mods';
import type { ModsOffReason } from './mods-off-reason.type';

const modsOffReason = (profile: Pick<Profile, 'race'> | null, settings: AppSettings, crashed = false): ModsOffReason | null => {
  if (profile === null) return 'no-profile';
  if (!experimentalFeaturesEnabled(settings)) return 'experimental';
  if (isWithoutMods()) return 'started-without';
  if (settings.vanillaSafe) return 'vanilla-safe';
  if (crashed) return 'crashed';
  return profile.race === undefined ? null : 'race';
};

export { modsOffReason };
