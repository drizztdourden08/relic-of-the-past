/* @layer renderer-app @kind logic */
import type { McpArgs, McpReplyEnvelope } from '@drizztdourden08/brock-mcp';
import type { DevCore } from '@rotp/game-core';
import type { DevToolResult, MemoryPlace } from './dev-tools.type';
import { memoryTarget } from './memory-target';
import { runDevTool } from './run-dev-tool';

const withMemoryTarget = (
  args: McpArgs,
  work: (core: DevCore, place: MemoryPlace) => DevToolResult,
): Promise<McpReplyEnvelope> => runDevTool((core): DevToolResult => {
  const target = memoryTarget(args);
  return 'error' in target ? { ok: false, error: target.error } : work(core, target);
});

export { withMemoryTarget };
