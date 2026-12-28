/* @layer renderer-app @kind logic */
import { devMemory, devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { Pad } from './hand-play.type';
import { BRIGHTNESS_RAM, FADE_FRAMES, FADE_STEP_FRAMES, FULL_BRIGHTNESS } from './play-turn.constants';

const isFading = (core: DevCore): boolean => devMemory.read(core, 'ram', BRIGHTNESS_RAM) !== FULL_BRIGHTNESS
  || devTeleport.playState(core).code === TELEPORT_CODE.transition;

const passFade = async (core: DevCore, pad: Pad): Promise<void> => {
  for (let ran = 0; ran < FADE_FRAMES && isFading(core); ran += FADE_STEP_FRAMES) await pad.hold(0, FADE_STEP_FRAMES);
};

export { passFade };
