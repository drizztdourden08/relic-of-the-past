/* @layer renderer-lib @kind logic */
import type { KeyboardTarget } from '@drizztdourden08/tessera/composites';
import type { ShortcutKey } from '@drizztdourden08/tessera/primitives';
import { CAPS, NUMPAD_TARGET, SIDE_TARGET } from './key-places.constants';

const capOfTarget = (target: KeyboardTarget): ShortcutKey =>
  (CAPS[target] ?? target.replace(NUMPAD_TARGET, '').replace(SIDE_TARGET, '')) as ShortcutKey;

export { capOfTarget };
