/* @layer bridge-wasm @kind logic */
import { ROTP_AP_IDS } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';
import type { RoomHint } from './told.type';

const isHint = (row: unknown): row is RoomHint =>
  typeof row === 'object' && row !== null && 'finding_player' in row && 'location' in row && typeof row.location === 'number';

const hintedPlacesInRoom = (value: unknown, slot: number): readonly LocationKey[] =>
  (Array.isArray(value) ? value : []).filter(isHint)
    .flatMap(({ finding_player: finder, location }) => (finder === slot ? ROTP_AP_IDS.locationKeyOf(location) ?? [] : []));

export { hintedPlacesInRoom };
