/* @layer shared-input @kind logic */
import { schemeRuntime } from './scheme-runtime-state';

const setOneItem = (on: boolean): void => {
  schemeRuntime.hasOneItem = on;
};

export { setOneItem };
