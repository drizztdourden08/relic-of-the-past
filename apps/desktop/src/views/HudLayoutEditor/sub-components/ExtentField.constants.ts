/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { EXTENT_MODES } from '@app/hud-layout-editing/track-extents';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ExtentUnit } from '@app/hud-layout-editing/track-extents';

const EXTENT_UNITS: readonly { mode: ExtentUnit; label: Message; suffix: string }[] = [
  ...EXTENT_MODES,
  { mode: 'data', label: msg('hud-editor:extent-field.unit.data'), suffix: 'ƒx' },
];

export { EXTENT_UNITS };
