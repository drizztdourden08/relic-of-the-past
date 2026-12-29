/* @layer renderer-app @kind logic */
import { log } from '@app/log-bus';
import { startupFlag } from '@app/launch-flags/startup-flag';
import type { LoadedScript } from '../input-script/input-script.type';
import { loadInputScript } from '../input-script/load-input-script';
import { prepareLaunchConnection } from '../launch-connect/prepare-launch-connection';
import { screenshotHold } from '../screenshot-hold';
import type { AutoLaunch } from './auto-launch.type';

const refusesRace = ({ race }: Profile, script: LoadedScript): boolean => {
  const startsPlayed = script.kind === 'ready' || startupFlag('auto-state') !== undefined;
  if (race === undefined || !startsPlayed) return false;
  log.app('[AutoTest] A race cannot start from a state or a recorded input', 'error');
  return true;
};

const prepareAutoLaunch = async (active: Profile, bootsGame: boolean): Promise<AutoLaunch | null> => {
  const script = await loadInputScript();
  const profile = script.kind === 'invalid' || refusesRace(active, script) ? null : await prepareLaunchConnection(active);
  if (profile !== null && script.kind !== 'invalid' && bootsGame) return { script, profile };
  screenshotHold.release();
  return null;
};

export { prepareAutoLaunch };
