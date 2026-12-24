/* @layer renderer-app @kind logic */
import type { McpArgs } from '@drizztdourden08/brock-mcp';
import { NO_ADDRESS, NO_SPACE, SPACE_OPTIONS } from './dev-tools.constants';
import type { MemoryTarget } from './dev-tools.type';
import { toolArg } from './tool-arg';

const memoryTarget = (args: McpArgs): MemoryTarget => {
  const space = toolArg.word(args.space, SPACE_OPTIONS);
  const address = toolArg.number(args.address);
  if (space === undefined) return { error: NO_SPACE };
  return address === undefined ? { error: NO_ADDRESS } : { space, address };
};

export { memoryTarget };
