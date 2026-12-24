/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const HEIGHT_LEVEL_LABELS: Readonly<Record<string, Message>> = {
  'heightLevels.low': msg('views-shadow-editor:heightLevels.low'),
  'heightLevels.mid': msg('views-shadow-editor:heightLevels.mid'),
  'heightLevels.high': msg('views-shadow-editor:heightLevels.high'),
  'heightLevels.wall': msg('views-shadow-editor:heightLevels.wall'),
};

export { HEIGHT_LEVEL_LABELS };
