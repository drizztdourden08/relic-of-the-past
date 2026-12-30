/* @layer renderer-app @kind logic */
import { VIRTUAL_PREFIX, virtualLocationOf } from '@rotp/randomizer';
import { recordText } from './record-text-of';
import { slotLocationText } from './slot-location-text';
import type { NamedRecord } from './record-text.type';

const checkNameElsewhere = ({ id, name }: NamedRecord): string =>
  (id.startsWith(VIRTUAL_PREFIX) ? slotLocationText(virtualLocationOf(id)) : undefined) ?? recordText('check', id, name);

export { checkNameElsewhere };
