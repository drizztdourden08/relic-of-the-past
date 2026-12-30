/* @layer renderer-lib @kind constants */
import type { InputIconPicture, InputIconFamily } from '@drizztdourden08/tessera/primitives';

const OPEN_COLOR = 'currentColor';

const BODY_COLOR = '#FFFFFF';

const REAL_BUTTONS: Readonly<Partial<Record<string, InputIconPicture>>> = {
  'buttons/gc/gc_button_a.svg': { family: 'gamecube', name: 'a' },
  'buttons/gc/gc_button_b.svg': { family: 'gamecube', name: 'b' },
  'buttons/gc/gc_button_x.svg': { family: 'gamecube', name: 'x' },
  'buttons/gc/gc_button_y.svg': { family: 'gamecube', name: 'y' },
};

const DPAD_FILE = /^buttons\/(\w+)\/\w+?_dpad(?:_(up|down|left|right))?\.svg$/;

const FAMILY_OF_FOLDER: Readonly<Partial<Record<string, InputIconFamily>>> = {
  xbox: 'xbox', playstation: 'playstation', switch: 'switch', gc: 'gamecube', snes: 'snes', generic: 'generic',
};

export { BODY_COLOR, DPAD_FILE, FAMILY_OF_FOLDER, OPEN_COLOR, REAL_BUTTONS };
