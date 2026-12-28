/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const OPTION_TEXT: Readonly<Record<string, MessageKey>> = {
  clock: 'widgets:timer.settings.large.label',
  'clock.real': 'widgets:timer.real',
  'clock.game': 'widgets:timer.game',
  view: 'widgets:controls.view.label',
  'view.mapping': 'widgets:controls.view.mapping',
  'view.controller': 'widgets:controls.view.controller',
  'view.compact': 'widgets:controls.view.compact',
  device: 'widgets:controls.device.label',
  names: 'widgets:controls.names.label',
  keyboard: 'widgets:controls.keys.label',
  'keyboard.used': 'widgets:controls.keys.used',
  'keyboard.full': 'widgets:controls.keys.full',
  shown: 'widgets:controls.shown.label',
  'shown.pressed': 'widgets:controls.shown.pressed',
  'shown.all': 'widgets:controls.shown.all',
  line: 'widgets:controls.line.label',
  'line.column': 'widgets:controls.line.column',
  'line.row': 'widgets:controls.line.row',
  'line.grid': 'widgets:controls.line.grid',
};

export { OPTION_TEXT };
