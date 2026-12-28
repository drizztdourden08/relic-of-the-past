/* @layer renderer-app @kind logic */
import { setActiveNames } from '@app/game/record-text/set-active-names';
import { registerWidgetGame } from './register-widget-game';
import type { NamesSlice } from './widget-mirror.type';

const applyNamesSlice = (names: NamesSlice): void => {
  setActiveNames(new Map(Object.entries(names)));
  registerWidgetGame();
};

export { applyNamesSlice };
