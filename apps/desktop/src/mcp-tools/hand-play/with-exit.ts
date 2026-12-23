/* @layer renderer-app @kind logic */
import type { McpReplyEnvelope } from '@drizztdourden08/brock-mcp';
import type { DevToolResult, ToolArg } from '../dev-tools/dev-tools.type';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { findExit } from './find-exit';
import type { ExitVisit } from './hand-play.type';
import { readLiveScreen } from './read-live-screen';
import { withPad } from './with-pad';

const withExit = (id: ToolArg, work: (visit: ExitVisit) => Promise<DevToolResult>): Promise<McpReplyEnvelope> =>
  runDevTool((core) => withPad(async (pad) => {
    const live = readLiveScreen(core);
    const found = findExit(live, toolArg.text(id));
    if ('refusal' in found) return found.refusal;
    return work({ core, pad, live, exit: found.exit });
  }));

export { withExit };
