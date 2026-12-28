/* @layer renderer-lib @kind logic */
import { shareWithWidgets, widgets } from '@drizztdourden08/brock-react';
import type { SharedStore, WidgetSnapshot } from '@drizztdourden08/brock-react';
import { CONTROLS_WIDGET, INPUT_SLICES } from './input-display.constants';
import { inputDisplaySource } from './input-display-source';
import type { DisplayLive, DisplaySetup, InputDisplay } from './input-display.type';

const shared: SharedStore<InputDisplay> = {
  getState: inputDisplaySource.getState,
  subscribe: (listener) => inputDisplaySource.subscribe(() => {
    const state = inputDisplaySource.getState();
    listener(state, state);
  }),
};

const startSharing = (): (() => void) => {
  const stops = [
    shareWithWidgets<InputDisplay, DisplaySetup>(shared, {
      kind: INPUT_SLICES.setup, delay: 0, pick: ({ pads, mapping }) => ({ pads, mapping }),
    }),
    shareWithWidgets<InputDisplay, DisplayLive>(shared, {
      kind: INPUT_SLICES.live, delay: 0, pick: ({ readings, keys, active }) => ({ readings, keys, active }),
    }),
  ];
  return () => stops.forEach((stop) => stop());
};

const shareInputDisplay = (): void => {
  let stop: (() => void) | null = null;
  const follow = (snapshot: readonly WidgetSnapshot[]): void => {
    const isOut = snapshot.some(({ id, popped }) => id === CONTROLS_WIDGET && popped);
    if (isOut === (stop !== null)) return;
    stop?.();
    stop = isOut ? startSharing() : null;
  };
  widgets.subscribe(follow);
  follow(widgets.list());
};

export { shareInputDisplay };
