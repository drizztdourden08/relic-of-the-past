/* @layer bridge-wasm @kind logic */
import type { SaveWarning } from '@rotp/game-core';
import { SERIOUS_CODES } from './load-faults.constants';

const isSeriousWarning = ({ code }: SaveWarning): boolean => SERIOUS_CODES.has(code);

export { isSeriousWarning };
