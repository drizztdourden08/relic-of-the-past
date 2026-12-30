/* @layer shared-input @kind logic */
import { publishBindings } from './publish-bindings';
import { reseedEdges } from './reseed-edges';
import { schemeRuntime } from './scheme-runtime-state';

const setOneItem = (on: boolean): void => {
  if (schemeRuntime.hasOneItem === on) return;
  schemeRuntime.hasOneItem = on;
  reseedEdges();
  publishBindings();
};

export { setOneItem };
