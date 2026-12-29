/* @layer bridge-wasm @kind logic */
import { coreHold, resumeAudio, suspendAudio, wasmSetPaused } from '@rotp/game-core';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';

const createRoundHold = () => {
  let isHeld = false;

  return {
    set: (isOn: boolean): void => {
      if (isOn === isHeld) return;
      isHeld = isOn;
      coreHold.on = isOn;
      const isPaused = peekInputManager()?.isPaused() ?? false;
      wasmSetPaused(isOn || isPaused);
      if (isOn) suspendAudio();
      else if (!isPaused) resumeAudio();
    },
    forget: (): void => {
      if (isHeld) coreHold.on = false;
      isHeld = false;
    },
  };
};

const roundHold = createRoundHold();

export { roundHold };
