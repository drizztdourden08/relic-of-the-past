/* @layer shared-input @kind constants */
import type { CoreVerb } from './default-modern-bindings/default-modern-bindings.type';

const MENU_CONSUMED_VERBS: readonly CoreVerb[] = [
  'up', 'down', 'left', 'right', 'pause', 'confirm', 'cancel', 'prevScreen', 'nextScreen',
];

const CAPTURE_CONSUMED_VERBS: readonly CoreVerb[] = ['up', 'down', 'left', 'right', 'pause'];

export { CAPTURE_CONSUMED_VERBS, MENU_CONSUMED_VERBS };
