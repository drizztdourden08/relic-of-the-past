/* @layer renderer-components @kind constants */
import type { IconName } from '@drizztdourden08/tessera/primitives';

const PLACEHOLDERS: Readonly<Record<string, IconName | undefined>> = {
  text: 'type', shape: 'heart', slot: 'square', spacer: 'arrow-left-right', repeat: 'copy', switch: 'split',
  button: 'circle-dot', countdown: 'clock', container: 'layout-list', picture: 'image', page: 'app-window',
  link: 'link', bar: 'menu', hero: 'person-standing', snapshot: 'camera', controller: 'gamepad-2', part: 'puzzle', map: 'map',
  'map-sign': 'map', clock: 'sun',
};
const UNKNOWN_ART: IconName = 'circle-help';
const BLANK_ART: IconName = 'circle';

export { BLANK_ART, PLACEHOLDERS, UNKNOWN_ART };
