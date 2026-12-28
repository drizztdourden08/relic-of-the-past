/* @layer renderer-app @kind logic */
import type { McpArgs, McpReplyEnvelope } from '@drizztdourden08/brock-mcp';
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { findExit } from './find-exit';
import type { ExitVisit } from './hand-play.type';
import { passFade } from './pass-fade';
import { playLiveScreen } from './play-live-screen';
import { withPad } from './with-pad';

const withExit = (args: McpArgs, work: (visit: ExitVisit) => Promise<DevToolResult>): Promise<McpReplyEnvelope> =>
  runDevTool((core) => withPad(async (pad) => {
    await passFade(core, pad);
    const live = playLiveScreen(core);
    const found = findExit(live, { id: toolArg.text(args.id) ?? '', screen: toolArg.text(args.screen) });
    if ('refusal' in found) return found.refusal;
    return work({ core, pad, live, quarter: found.quarter, exit: found.exit });
  }));

export { withExit };
