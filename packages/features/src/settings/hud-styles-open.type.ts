/* @layer shared-types @kind types */
import type { DeveloperSettings } from './developer-settings.type';

type HudStyleGates = Pick<DeveloperSettings, 'developerToolsEnabled' | 'experimentalFeaturesEnabled' | 'inRace'>;

export type { HudStyleGates };
