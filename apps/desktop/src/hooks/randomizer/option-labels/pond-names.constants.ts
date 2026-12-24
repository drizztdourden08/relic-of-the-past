/* @layer renderer-hooks @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PondId } from '@rotp/randomizer';

const POND_NAMES: Readonly<Record<PondId, Message>> = {
  capacity: msg('randomizer:pond.name.capacity'),
  wishing: msg('randomizer:pond.name.wishing'),
  cursed: msg('randomizer:pond.name.cursed'),
};

export { POND_NAMES };
