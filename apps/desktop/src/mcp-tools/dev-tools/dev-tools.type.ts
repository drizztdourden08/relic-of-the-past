/* @layer renderer-app @kind types */
import type { McpArgs } from '@drizztdourden08/brock-mcp';

type ToolArg = McpArgs[string];

interface DevToolResult {
  ok: boolean;
  error?: string;
  nearMatches?: readonly string[];
}

interface MemoryPlace {
  space: 'ram' | 'save';
  address: number;
}

type MemoryTarget = MemoryPlace | { error: string };

export type {
  DevToolResult, MemoryPlace, MemoryTarget, ToolArg,
};
