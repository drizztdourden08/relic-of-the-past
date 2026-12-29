/* @layer renderer-lib @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceRoomForm } from '@rotp/randomizer';
import type { RaceSetup } from '@rotp/run-record';

interface RoomTarget {
  url: string;
  slot: string;
  password: string | null;
  romFile: string;
}

type FoundRoomRace =
  | { ok: true; race: RaceSetup; form: RaceRoomForm; seed: string }
  | { ok: false; text: Text };

export type { FoundRoomRace, RoomTarget };
