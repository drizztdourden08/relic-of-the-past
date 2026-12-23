/* @layer renderer-app @kind logic */
import { buttonMask } from './direction-mask';
import { FACE_TAP_FRAMES } from './ground-items.constants';
import type { ButtonPlay, Pad } from './hand-play.type';

const playButton = async (pad: Pad, { direction, button, frames, idle }: ButtonPlay): Promise<boolean> =>
  (direction === undefined || await pad.hold(buttonMask(direction), FACE_TAP_FRAMES))
  && (await pad.hold(buttonMask(button), frames)) && (await pad.hold(0, idle));

export { playButton };
