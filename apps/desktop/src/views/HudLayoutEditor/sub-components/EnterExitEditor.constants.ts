/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudEnterExitProperty, HudScreenSide } from '@rotp/hud';

const OPTIONS: readonly { value: HudEnterExitProperty; label: Message }[] = [
  { value: 'opacity', label: msg('hud-editor:enter-exit.fade') }, { value: 'scale', label: msg('hud-editor:enter-exit.scale') }, { value: 'position', label: msg('hud-editor:enter-exit.slide') },
];

const SCREEN_SIDES: readonly { value: HudScreenSide; label: Message }[] = [
  { value: 'left', label: msg('hud-editor:enter-exit.from.left') },
  { value: 'right', label: msg('hud-editor:enter-exit.from.right') },
  { value: 'top', label: msg('hud-editor:enter-exit.from.top') },
  { value: 'bottom', label: msg('hud-editor:enter-exit.from.bottom') },
];

const DEFAULT_MS = 200;
const SCALE_FROM_MAX = 2;
const SCALE_FROM_STEP = 0.05;

export { DEFAULT_MS, OPTIONS, SCALE_FROM_MAX, SCALE_FROM_STEP, SCREEN_SIDES };
