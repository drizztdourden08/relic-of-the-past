/* @layer renderer-lib @kind logic */
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { RaceSetup } from '@rotp/run-record';

const mayPlayOnline = (settings: Parameters<typeof experimentalFeaturesEnabled>[0], race: RaceSetup | undefined): boolean =>
  race?.items === 'archipelago' || experimentalFeaturesEnabled(settings);

export { mayPlayOnline };
