/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { partIsOn } from '@app/game/picture-parts';
import type { WantedSeason } from './useSeasons.type';

const seasonWanted = (): WantedSeason => {
  const settings = liveSettingsNow();
  if (!settings || settings.vanillaSafe) return { setting: 'off', hasLeaves: false };
  return { setting: settings.seasons, hasLeaves: partIsOn('leaves') };
};

export { seasonWanted };
