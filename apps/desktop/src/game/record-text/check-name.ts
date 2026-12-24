/* @layer renderer-app @kind logic */
import { VIRTUAL_PREFIX, virtualLocationOf } from '@rotp/randomizer';
import { nameOf } from './name-of';
import { slotLocationText } from './slot-location-text';
import type { NamedRecord } from './record-text.type';

const recordedName = nameOf('check');

const checkName = (check: NamedRecord): string =>
  (check.id.startsWith(VIRTUAL_PREFIX) ? slotLocationText(virtualLocationOf(check.id)) : undefined) ?? recordedName(check);

export { checkName };
