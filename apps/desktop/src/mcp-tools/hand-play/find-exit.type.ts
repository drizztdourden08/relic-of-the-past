/* @layer renderer-app @kind types */
import type { HandExit } from '@rotp/navigation';
import type { DevToolResult } from '../dev-tools/dev-tools.type';

type ExitLookup = { exit: HandExit } | { refusal: DevToolResult };

export type { ExitLookup };
