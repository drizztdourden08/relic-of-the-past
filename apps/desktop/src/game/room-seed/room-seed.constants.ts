/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const ROOM_SILENT = msg('views-game-session:notStarted.roomSilent');

const BAD_SLOT_DATA = msg('randomizer-rotp:notice.refused.slot-data');

const KEPT_SEED_PLAYS = msg('views-game-session:roomSeed.kept');

const KEPT_SEED_TOAST_ID = 'room-seed-kept';

const KEPT_SEED_TOAST_MS = 10_000;

const SLOT_PROBE_MS = 10_000;

const SEED_WAIT_MS = 30_000;

const LINE_LOST = 1006;

export { BAD_SLOT_DATA, KEPT_SEED_PLAYS, KEPT_SEED_TOAST_ID, KEPT_SEED_TOAST_MS, LINE_LOST, ROOM_SILENT, SEED_WAIT_MS, SLOT_PROBE_MS };
