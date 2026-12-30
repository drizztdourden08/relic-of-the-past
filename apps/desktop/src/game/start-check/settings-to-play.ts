/* @layer renderer-lib @kind logic */
import type { SettingsStore } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import type { GameSettings } from '@rotp/features';
import { raceSettingsForStart } from '@app/game/race';
import { waitsForRoom } from '@app/game/hosted-room';
import { log } from '@app/log-bus';
import type { AppSettings } from '@app/settings.type';
import { readConfig } from '@app/storage/profile-store';
import { askExperimental } from './ask-experimental';
import { needsExperimental } from './needs-experimental';
import { EXPERIMENTAL_ON, LOBBY_WAITS, NOT_STARTED_TOAST_ID } from './start-check.constants';
import { tellNotStarted } from './tell-not-started';
import { turnOnExperimental } from './turn-on-experimental';

const settingsToPlay = async (profile: Profile, store: SettingsStore<AppSettings>): Promise<GameSettings | null> => {
  const { id, name, randomizer } = profile;
  toast.dismiss(NOT_STARTED_TOAST_ID);
  if (randomizer?.mode === 'archipelia' && !waitsForRoom(profile)) {
    tellNotStarted(LOBBY_WAITS);
    return null;
  }
  const settings = await raceSettingsForStart(profile, await readConfig(id));
  if (!needsExperimental(profile, settings)) return settings;
  log.app(`The profile "${name}" needs Experimental Features to play`, 'warn');
  if (!(await askExperimental(name))) return null;
  await turnOnExperimental(store, id);
  return { ...settings, ...EXPERIMENTAL_ON };
};

export { settingsToPlay };
