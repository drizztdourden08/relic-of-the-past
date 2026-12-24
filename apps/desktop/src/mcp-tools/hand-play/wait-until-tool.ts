/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import {
  CORE_STOPPED, MAX_WAIT_FRAMES, WAIT_CHUNK_FRAMES, WAIT_FRAME_LIMIT,
} from './hand-play.constants';
import { openReport } from './open-report';
import { WAIT_CONDITIONS } from './wait-conditions.constants';
import { CONDITION_NAMES } from './wait-until-tool.constants';
import { withPad } from './with-pad';

const waitUntilTool = defineMcpTool({
  name: MCP_TOOL_NAMES.waitUntil,
  description: `Runs frames with nothing held until a condition holds or the frame limit passes. condition is one of ${CONDITION_NAMES.join(', ')}: `
    + 'play is normal play with Link under control; dialogue is a text box open and dialogue-closed is none open; '
    + 'transition-done is no screen or room transition running; item-text is a picked up '
    + 'item on show, held up by Link or risen from a chest. '
    + 'frames is the limit, 600 by default. The reply says met and the frames run; a limit reached is a failed call. '
    + 'Close a text box with rotp_press A.',
  destructive: true,
  args: {
    condition: { type: 'string', label: `one of ${CONDITION_NAMES.join(', ')}` },
    frames: { type: 'number', label: `frame limit, ${WAIT_FRAME_LIMIT} by default`, optional: true, min: 0, max: MAX_WAIT_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    openReport(core);
    const condition = (toolArg.text(args.condition) ?? '').toLowerCase();
    const holds = WAIT_CONDITIONS[condition];
    if (!holds) {
      const nearMatches = CONDITION_NAMES.filter((name) => condition !== '' && name.includes(condition));
      return { ok: false, error: `unknown condition "${condition}": use one of ${CONDITION_NAMES.join(', ')}`, nearMatches };
    }
    const limit = toolArg.number(args.frames) ?? WAIT_FRAME_LIMIT;
    let frames = 0;
    while (!holds(core) && frames < limit) {
      if (!(await pad.hold(0, WAIT_CHUNK_FRAMES))) return { ok: false, error: CORE_STOPPED, condition, frames };
      frames += WAIT_CHUNK_FRAMES;
    }
    return holds(core)
      ? { ok: true, condition, met: true, frames }
      : { ok: false, error: `${condition} did not hold within ${limit} frames`, condition, met: false, frames };
  })),
});

export { waitUntilTool };
