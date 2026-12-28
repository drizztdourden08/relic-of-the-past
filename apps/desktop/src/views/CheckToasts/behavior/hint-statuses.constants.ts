/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const HINT_STATUSES: Readonly<Partial<Record<string, Text>>> = {
  found: msg('randomizer-rotp:notice.hint-status.found'),
  'not found': msg('randomizer-rotp:notice.hint-status.not-found'),
  unspecified: msg('randomizer-rotp:notice.hint-status.unspecified'),
  'no priority': msg('randomizer-rotp:notice.hint-status.no-priority'),
  avoid: msg('randomizer-rotp:notice.hint-status.avoid'),
  priority: msg('randomizer-rotp:notice.hint-status.priority'),
};

export { HINT_STATUSES };
