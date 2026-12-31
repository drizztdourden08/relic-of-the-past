/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import type { WantedSeason } from './useSeasons.type';

const seasonWanted = (): WantedSeason => {
  const settings = liveSettingsNow();
  if (!settings || settings.vanillaSafe) return { setting: 'off', hasLeaves: false };
  return { setting: settings.seasons, hasLeaves: settings.seasonLeaves };
};

export { seasonWanted };
