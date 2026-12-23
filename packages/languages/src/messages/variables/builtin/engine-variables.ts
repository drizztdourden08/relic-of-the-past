/* @layer shared-game @kind logic */
import type { EngineVariable } from '../types';
import { ENGINE_VARIABLES } from './builtin.constants';

const engineVariables = (): EngineVariable[] => ENGINE_VARIABLES.map((variable) => ({ ...variable }));

export { engineVariables };
