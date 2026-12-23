/* @layer renderer-lib @kind logic */
import { holdUntilRelease } from './hold-until-release';
import { reseedEdges } from './reseed-edges';
import { schemeRuntime } from './scheme-runtime-state';

const setMenuSinkOpen = (open: boolean): void => {
  if (schemeRuntime.menuSink.open === open) return;
  schemeRuntime.menuSink.open = open;
  schemeRuntime.menuSink.capturing = false;
  if (!open && schemeRuntime.menuSink.reader) holdUntilRelease();
  reseedEdges();
};

export { setMenuSinkOpen };
