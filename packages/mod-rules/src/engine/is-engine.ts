/* @layer packages @kind logic */
import { ENGINE_CALLS } from './engine.constants';
import type { EngineExports } from './engine.type';

const isEngine = (value: unknown): value is EngineExports =>
  typeof value === 'object' && value !== null && ENGINE_CALLS.every((name) => name in value);

export { isEngine };
