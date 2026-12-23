/* @layer renderer-lib @kind logic */
import { reseedEdges } from './reseed-edges';
import { schemeRuntime } from './scheme-runtime-state';
import type { MenuReader } from './scheme-runtime.type';

const setMenuSinkReader = (reader: MenuReader | null): void => {
  schemeRuntime.menuSink.reader = reader;
  reseedEdges();
};

export { setMenuSinkReader };
