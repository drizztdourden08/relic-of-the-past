/* @layer renderer-lib @kind logic */
import { schemeRuntime } from './scheme-runtime-state';

const setMenuSinkCapturing = (capturing: boolean): void => {
  schemeRuntime.menuSink.capturing = capturing;
};

export { setMenuSinkCapturing };
