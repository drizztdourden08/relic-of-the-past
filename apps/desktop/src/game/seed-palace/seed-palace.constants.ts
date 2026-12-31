/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const PALACE_FILES_MISSING = msg('randomizer-rotp:palace.files-missing');

const PALACE_VANILLA_SAFE = msg('randomizer-rotp:palace.vanilla-safe');

const RACE_FILES_MISSING = msg('race-lobby:refusal.palace');

const STATE_FILES_MISSING = msg('randomizer-rotp:palace.state.files-missing');
const STATE_PALACE_OFF = msg('randomizer-rotp:palace.state.off');
const STATE_VANILLA_SAFE = msg('randomizer-rotp:palace.state.vanilla-safe');
const FILE_FILES_MISSING = msg('randomizer-rotp:palace.file.files-missing');

const PALACE_TOAST_ID = 'palace-missing';
const FIRST_PALACE_ROOM = 0x200;
const PALACE_BLOCK = { at: 0x1e00, bytes: 0x40, slots: 3, mark: 0x5242 } as const;

export {
  FILE_FILES_MISSING, FIRST_PALACE_ROOM, PALACE_BLOCK, PALACE_FILES_MISSING, PALACE_TOAST_ID, PALACE_VANILLA_SAFE, RACE_FILES_MISSING, STATE_FILES_MISSING,
  STATE_PALACE_OFF, STATE_VANILLA_SAFE,
};
