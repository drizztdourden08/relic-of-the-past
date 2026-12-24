/* @layer renderer-app @kind types */
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import type { ExitVisit } from './hand-play.type';

type ExitLookup = Pick<ExitVisit, 'exit' | 'quarter'> | { refusal: DevToolResult };

interface ExitName {
  id: string;
  screen: string | undefined;
}

export type { ExitLookup, ExitName };
