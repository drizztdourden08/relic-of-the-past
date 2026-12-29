/* @layer bridge-wasm @kind logic */
import { getModule, hasCoreExport } from '@rotp/game-core';
import { MOST_COUNTED, SET_EXPORT } from './ap-taken-ahead.constants';

const setApTakenAhead = (count: number): void => {
  const core = getModule();
  if (core && hasCoreExport(SET_EXPORT)) core.ccall(SET_EXPORT, null, ['number'], [Math.min(count, MOST_COUNTED)]);
};

export { setApTakenAhead };
