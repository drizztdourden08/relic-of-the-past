/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PlayHudMode } from './controls.type';

const FINE_BELOW = 2;
const FINE_STEP = 0.05;

const PLAY_HUD_MODES: readonly { value: PlayHudMode; label: Message }[] = [
  { value: 'keep', label: msg('hud-editor:play-hud.keep') },
  { value: 'hide', label: msg('hud-editor:play-hud.hide') },
  { value: 'chosen', label: msg('hud-editor:play-hud.chosen') },
];

export { FINE_BELOW, FINE_STEP, PLAY_HUD_MODES };
