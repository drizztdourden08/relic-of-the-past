/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const HINT_STATUSES: Readonly<Partial<Record<string, Text>>> = {
  found: msg('randomizer:notice.hint-status.found'),
  'not found': msg('randomizer:notice.hint-status.not-found'),
  unspecified: msg('randomizer:notice.hint-status.unspecified'),
  'no priority': msg('randomizer:notice.hint-status.no-priority'),
  avoid: msg('randomizer:notice.hint-status.avoid'),
  priority: msg('randomizer:notice.hint-status.priority'),
};

export { HINT_STATUSES };
