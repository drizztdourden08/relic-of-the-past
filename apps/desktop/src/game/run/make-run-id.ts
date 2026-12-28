/* @layer bridge-wasm @kind logic */
import { ID_RADIX, ID_TAIL_END, ID_TAIL_START } from './run.constants';

const makeRunId = (): string =>
  Date.now().toString(ID_RADIX) + Math.random().toString(ID_RADIX).slice(ID_TAIL_START, ID_TAIL_END);

export { makeRunId };
