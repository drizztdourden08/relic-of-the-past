/* @layer renderer-components @kind logic */
import { DEFAULT_FUNCTION_MAPPINGS } from '@rotp/features';
import type { FunctionMapping } from '@rotp/features';

const effectiveFunctionMappings = (saved: readonly FunctionMapping[] | undefined): FunctionMapping[] => {
  const stored = saved ?? [];
  const present = new Set(stored.map((mapping) => mapping.action));
  return [...stored, ...DEFAULT_FUNCTION_MAPPINGS.filter((mapping) => !present.has(mapping.action))];
};

export { effectiveFunctionMappings };
