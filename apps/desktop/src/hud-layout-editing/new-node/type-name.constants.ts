/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const TYPE_NAMES: Readonly<Record<string, MessageKey>> = {
  row: 'hud-editing:node.row',
  column: 'hud-editing:node.column',
  grid: 'hud-editing:node.grid',
  text: 'hud-editing:node.text',
  repeat: 'hud-editing:node.repeat',
  switch: 'hud-editing:node.switch',
  spacer: 'hud-editing:node.spacer',
  shape: 'hud-editing:node.shape',
  countdown: 'hud-editing:node.countdown',
  overlay: 'hud-editing:toolbar.overlay',
};

export { TYPE_NAMES };
