/* @layer shared-types @kind logic */
import type { DeveloperSettings } from './developer-settings.type';
import { experimentalFeaturesEnabled } from './experimental-features-enabled';

type HudStyleGates = Pick<DeveloperSettings, 'developerToolsEnabled' | 'experimentalFeaturesEnabled' | 'inRace'>;

const hudStylesOpen = (settings: HudStyleGates): boolean => settings.inRace === true || experimentalFeaturesEnabled(settings);

export { hudStylesOpen };
