/* @layer renderer-lib @kind logic */
import { raceMismatch } from '@rotp/run-record';
import type { RaceMismatch, RaceSetup } from '@rotp/run-record';
import { appVersion } from '@app/game/run/app-version';
import { romSha1Of } from '@app/game/run/rom-sha1-of';
import { racePlacementHash } from './race-placement-hash';

const raceMismatchHere = async (profileId: string, race: RaceSetup, romFile: string): Promise<RaceMismatch[]> =>
  raceMismatch(race, {
    app: await appVersion(),
    romSha1: await romSha1Of(romFile),
    ...(race.items === 'randomizer' ? { placement: await racePlacementHash(profileId) } : {}),
  });

export { raceMismatchHere };
