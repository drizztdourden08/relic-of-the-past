/* @layer renderer-lib @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyChoices } from '@rotp/race-lobby';
import type { RaceSetup } from '@rotp/run-record';

type RaceCompany = 'alone' | 'others';

type RaceRole = 'host' | 'guest';

type RaceSearch = { kind: 'none' } | { kind: 'looking' } | { kind: 'found'; race: RaceSetup } | { kind: 'refused'; text: Text };

interface RaceOnlineDraft {
  company: RaceCompany;
  role: RaceRole;
  server: string;
  password: string;
  playerName: string;
  code: string;
  search: RaceSearch;
  choices: LobbyChoices;
}

export type { RaceCompany, RaceOnlineDraft, RaceRole, RaceSearch };
