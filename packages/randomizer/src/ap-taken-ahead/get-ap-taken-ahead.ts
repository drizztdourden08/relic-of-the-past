/* @layer bridge-wasm @kind logic */
import { getModule, hasCoreExport } from '@rotp/game-core';
import { GET_EXPORT } from './ap-taken-ahead.constants';

const getApTakenAhead = (): number => {
  const core = getModule();
  return core && hasCoreExport(GET_EXPORT) ? core.ccall(GET_EXPORT, 'number', [], []) : 0;
};

export { getApTakenAhead };
