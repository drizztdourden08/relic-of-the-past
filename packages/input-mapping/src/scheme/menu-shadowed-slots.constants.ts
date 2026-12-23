/* @layer shared-input @kind constants */
import type { CoreBindings } from '@rotp/game-data';

const MENU_CONSUMED_VERBS: readonly (keyof CoreBindings)[] = [
  'up', 'down', 'left', 'right', 'pause', 'confirm', 'cancel', 'prevScreen', 'nextScreen',
];

const CAPTURE_CONSUMED_VERBS: readonly (keyof CoreBindings)[] = ['up', 'down', 'left', 'right', 'pause'];

export { CAPTURE_CONSUMED_VERBS, MENU_CONSUMED_VERBS };
