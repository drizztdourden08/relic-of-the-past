/* @layer renderer-app @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { TouchEmit } from '@rotp/features';

const DIRECTION_NAMES: Readonly<Partial<Record<TouchEmit, MessageKey>>> = {
  up: 'save-studio-manual:facing.up',
  down: 'save-studio-manual:facing.down',
  left: 'save-studio-manual:facing.left',
  right: 'save-studio-manual:facing.right',
};

export { DIRECTION_NAMES };
