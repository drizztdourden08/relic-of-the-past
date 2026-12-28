/* @layer renderer-lib @kind logic */
import { subscribeWidgetSlice } from '@drizztdourden08/brock-react';
import { EMPTY_DISPLAY, INPUT_SLICES } from './input-display.constants';
import type { DisplayLive, DisplaySetup, InputDisplay, InputDisplaySource } from './input-display.type';

const mirrored: { display: InputDisplay } = { display: EMPTY_DISPLAY };

const mirroredInputDisplay: InputDisplaySource = {
  getState: () => mirrored.display,
  subscribe: (listener) => {
    const take = (part: Partial<InputDisplay>): void => {
      mirrored.display = { ...mirrored.display, ...part };
      listener();
    };
    const stops = [
      subscribeWidgetSlice<DisplaySetup>(INPUT_SLICES.setup, take),
      subscribeWidgetSlice<DisplayLive>(INPUT_SLICES.live, take),
    ];
    return () => stops.forEach((stop) => stop());
  },
};

export { mirroredInputDisplay };
