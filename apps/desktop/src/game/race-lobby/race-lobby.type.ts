/* @layer renderer-lib @kind types */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyChoices, RaceJoinDeps, RaceSession } from '@rotp/race-lobby';
import type { RaceRoomForm } from '@rotp/randomizer';
import type { RaceSetup } from '@rotp/run-record';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';

type CheckSetup = NonNullable<RaceJoinDeps['checkSetup']>;

type FoundRace = { ok: true; race: RaceSetup; seed?: undefined } | { ok: false; text: Text };

interface OpenLobbyInput {
  race: RaceSetup;
  server: string;
  password: string;
  choices: LobbyChoices;
  hosted: { form: RaceRoomForm; randomizer: ProfileRandomizerConfig } | null;
}

type HostedSetup = Pick<LobbySetup, 'form' | 'options'>;

type OpenParts = HostedSetup & Pick<LobbySetup, 'facts'>;

interface FindRaceInput {
  server: string;
  code: string;
  romFile: string;
  displayName: string;
}

interface LiveLink {
  profileId: string | null;
  session: RaceSession | null;
  place: RacePlaceTokens | null;
  late: boolean | null;
  places: number | null;
}

interface ToldReports {
  started: boolean;
  ended: boolean;
  paused: boolean;
  done: number;
  mark: string | null;
  sentAt: number;
}

interface Reporting {
  profileId: string;
  session: RaceSession;
  told: ToldReports;
  stop: () => void;
}

export type { CheckSetup, FindRaceInput, FoundRace, HostedSetup, LiveLink, OpenLobbyInput, OpenParts, Reporting };
