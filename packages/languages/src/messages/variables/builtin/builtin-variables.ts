/* @layer shared-game @kind logic */
import type { LegacyVariable } from '../types';
import { BUILTINS } from './builtin.constants';

const builtinVariables = (): LegacyVariable[] => BUILTINS.map((variable) => ({ ...variable }));

export { builtinVariables };
