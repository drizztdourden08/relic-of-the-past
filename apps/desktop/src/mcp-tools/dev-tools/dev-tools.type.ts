/* @layer renderer-app @kind types */
import type { McpArgs } from '@drizztdourden08/brock-mcp';

type ToolArg = McpArgs[string];

interface DevToolResult {
  ok: boolean;
  error?: string;
  nearMatches?: readonly string[];
}

type MemoryTarget =
  | { space: 'ram' | 'save'; address: number }
  | { error: string };

export type { DevToolResult, MemoryTarget, ToolArg };
