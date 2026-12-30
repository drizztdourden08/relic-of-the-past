/* @layer renderer-lib @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceRoomForm } from '@rotp/randomizer';
import type { LobbyChoices } from '@rotp/race-lobby';
import type { RaceSetup } from '@rotp/run-record';

type RaceCompany = 'alone' | 'others';

type RaceRole = 'host' | 'guest';

type RaceVia = 'archipelia' | 'archipelago';

type RaceSearch = { kind: 'none' } | { kind: 'looking' } | { kind: 'found'; race: RaceSetup; seed?: string } | { kind: 'refused'; text: Text };

interface RaceOnlineDraft {
  company: RaceCompany;
  role: RaceRole;
  via: RaceVia;
  hosted: boolean;
  form: RaceRoomForm;
  players: string;
  server: string;
  password: string;
  playerName: string;
  code: string;
  search: RaceSearch;
  choices: LobbyChoices;
}

export type { RaceCompany, RaceOnlineDraft, RaceRole, RaceSearch, RaceVia };
