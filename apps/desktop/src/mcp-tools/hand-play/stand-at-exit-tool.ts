/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { buttonMask } from './direction-mask';
import { findExit } from './find-exit';
import { FACE_FRAMES } from './hand-play.constants';
import { missText } from './miss-text';
import { moveToPoint } from './move-to-point';
import { readLiveScreen } from './read-live-screen';
import { withPad } from './with-pad';

const standAtExitTool = defineMcpTool({
  name: MCP_TOOL_NAMES.standAtExit,
  description: 'Puts Link on a walkable tile right next to an exit of the screen he is on, facing it. id is an id from '
    + 'rotp_list_exits. Link walks there with real pad input along the pathfinder route, so the screen is never changed '
    + 'by this tool. When the walk does not arrive (no-path, blocked, frame-limit) the call fails with the reason; pass '
    + 'place:true to set the position instead, which only works on this same screen. It refuses an id that is not on '
    + 'this screen and lists the ids that are. method says walked or placed.',
  destructive: true,
  args: {
    id: { type: 'string', label: 'exit id from rotp_list_exits' },
    place: { type: 'boolean', label: 'set the position on this screen when walking does not arrive', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const live = readLiveScreen(core);
    const found = findExit(live, toolArg.text(args.id));
    if ('refusal' in found) return found.refusal;
    const { exit } = found;
    if (!exit.standPosition) {
      return { ok: false, error: 'the flood from where Link stands reaches no walkable tile next to this exit', exit };
    }
    const moved = await moveToPoint({
      core, pad, live, point: exit.standPosition, place: args.place === true, facing: exit.walk,
    });
    if (moved.method === 'missed') return { ok: false, error: missText(moved), ...moved, exit };
    await pad.hold(buttonMask(exit.walk), FACE_FRAMES);
    return { ok: true, ...moved, facing: exit.walk, exit };
  })),
});

export { standAtExitTool };
