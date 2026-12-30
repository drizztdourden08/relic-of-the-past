/* @layer shared-types @kind logic */
import type { HudStyleGates } from './hud-styles-open.type';
import { experimentalFeaturesEnabled } from './experimental-features-enabled';

const hudStylesOpen = (settings: HudStyleGates): boolean => settings.inRace === true || experimentalFeaturesEnabled(settings);

export { hudStylesOpen };
