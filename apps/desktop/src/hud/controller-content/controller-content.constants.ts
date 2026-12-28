/* @layer renderer-lib @kind constants */
import type { DeviceFamily } from '@rotp/game-data';
import type { PadLook } from '@app/input/pad-art';

const LOOK_OF_FAMILY: Readonly<Partial<Record<DeviceFamily, PadLook>>> = {
  xbox: 'xbox', playstation: 'playstation', nintendo: 'nintendo',
};

const GAMECUBE_ICON = 'gc-';

const LOOK_LACKS: Readonly<Partial<Record<PadLook, readonly string[]>>> = {
  gamecube: ['BACK', 'GUIDE', 'MISC1', 'LEFT_SHOULDER'],
  playstation: ['MISC1'],
};

export { GAMECUBE_ICON, LOOK_LACKS, LOOK_OF_FAMILY };
