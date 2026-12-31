/* @layer renderer-app @kind types */
import type { GameSettings } from '@rotp/features';

type ModsSettings = Pick<GameSettings, 'developerToolsEnabled' | 'experimentalFeaturesEnabled' | 'vanillaSafe'>;

type ModsOffReason = 'no-profile' | 'experimental' | 'started-without' | 'crashed' | 'vanilla-safe' | 'race';

export type { ModsOffReason, ModsSettings };
