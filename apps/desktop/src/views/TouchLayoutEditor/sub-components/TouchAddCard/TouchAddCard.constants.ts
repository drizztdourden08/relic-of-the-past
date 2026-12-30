/* @layer renderer-app @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { GroupPresetId } from '@rotp/input-mapping';

const GROUP_NAMES: Readonly<Record<GroupPresetId, MessageKey>> = {
  face: 'hud-editor:node.face-group',
  dpad: 'views-touch-controls:movement.dpad',
};

export { GROUP_NAMES };
