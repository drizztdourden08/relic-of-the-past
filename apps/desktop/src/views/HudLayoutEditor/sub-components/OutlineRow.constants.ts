/* @layer renderer-components @kind constants */
import type { DropZone } from '@app/hud-layout-editing/drop-intent';

const DROP_CLASS: Readonly<Record<DropZone, string>> = {
  before: 'is-drop-before',
  'inside-start': 'is-drop-inside is-drop-before',
  'inside-end': 'is-drop-inside is-drop-after',
  after: 'is-drop-after',
};

export { DROP_CLASS };
