/* @layer renderer-app @kind types */
import type { DevToolResult } from '../dev-tools/dev-tools.type';

interface WaitMiss {
  condition: string;
  frames: number;
  limit: number;
}

interface WaitMissReply extends DevToolResult {
  condition: string;
  met: boolean;
  partial: boolean;
  frames: number;
  framesLeft: number;
}

export type { WaitMiss, WaitMissReply };
