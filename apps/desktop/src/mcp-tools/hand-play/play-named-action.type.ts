/* @layer renderer-app @kind types */
import type { DevToolResult } from '../dev-tools/dev-tools.type';

interface NamedAction {
  action: string;
  direction: string | undefined;
  frames: number | undefined;
  then: number | undefined;
}

type ActionReport = DevToolResult & { action?: string };

export type { ActionReport, NamedAction };
