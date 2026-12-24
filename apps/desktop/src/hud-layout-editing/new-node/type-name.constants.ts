/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const TYPE_LABELS: Readonly<Record<string, MessageKey>> = {
  container: 'hud-editing:node.container',
  row: 'hud-editing:node.row',
  column: 'hud-editing:node.column',
  grid: 'hud-editing:node.grid',
  overlay: 'hud-editing:toolbar.overlay',
  ring: 'hud-editing:node.ring',
  text: 'hud-editing:node.text',
  repeat: 'hud-editing:node.repeat',
  switch: 'hud-editing:node.switch',
  spacer: 'hud-editing:node.spacer',
  shape: 'hud-editing:node.shape',
  countdown: 'hud-editing:node.countdown',
};

export { TYPE_LABELS };
