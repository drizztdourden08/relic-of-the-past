/* @layer packages @kind types */
import type { BuildRule, StandingsVisibility } from '@drizztdourden08/archipelia-lobby-protocol';

type LobbyDoor = 'anybody' | 'addresses' | 'password';

interface LobbyChoices {
  door: LobbyDoor;
  visibility: StandingsVisibility;
  countdownMs: number;
  late: boolean;
  builds: BuildRule;
  places: number | null;
}

export type { LobbyChoices, LobbyDoor };
