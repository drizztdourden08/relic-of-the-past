/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RaceCheck } from '@rotp/race-lobby';
import { checkRaceHere } from './check-race-here';
import { failureText } from './failure-text';
import { raceJoinConfig } from './race-join-config';
import type { FindRaceInput, FoundRace } from './race-lobby.type';
import { raceLobbyPort } from './race-lobby-port';

const findRace = async ({ server, code, romFile, displayName }: FindRaceInput): Promise<FoundRace> => {
  const config = await raceJoinConfig({ server, lobby: { code }, displayName });
  const seen: { check: RaceCheck | null } = { check: null };
  return new Promise((resolve) => {
    const session = raceLobbyPort.join(config, { code, checkSetup: checkRaceHere(romFile, (check) => { seen.check = check; }) });
    const stop = session.subscribe((_event, { failure, setupCheck, status }) => {
      if (failure !== null) finish({ ok: false, text: failureText(failure) });
      else if (setupCheck.status === 'failed') finish({ ok: false, text: setupCheck.problem.message });
      else if (setupCheck.status === 'ok' && seen.check?.ok === true) finish({ ok: true, race: seen.check.race });
      else if (status === 'ended') finish({ ok: false, text: msg('race-lobby:failure.lobby-full') });
    });
    const finish = (found: FoundRace): void => {
      stop();
      session.leave();
      resolve(found);
    };
  });
};

export { findRace };
