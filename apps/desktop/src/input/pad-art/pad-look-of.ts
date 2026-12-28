/* @layer renderer-lib @kind logic */
import { ANALOG_POSITIONS } from '@drizztdourden08/brock-input/renderer';
import type { PadLook } from './pad-art.type';
import { LOOK_OF_TYPE } from './pad-look-of.constants';

const padLookOf = (sdlType: string | null | undefined, positions: ReadonlySet<string>): PadLook => {
  if (!ANALOG_POSITIONS.some((position) => positions.has(position))) return 'snes';
  return LOOK_OF_TYPE[sdlType ?? ''] ?? 'generic';
};

export { padLookOf };
