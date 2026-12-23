/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { collectDrops } from './collect-drops';
import { liveDrops } from './live-drops';
import { readCounters } from './read-counters';
import { readLiveScreen } from './read-live-screen';
import { withPad } from './with-pad';

const collectItemsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.collectItems,
  description: 'Gathers every live drop of the screen Link is on by moving him onto each one, so the pickup code of the '
    + 'game runs and no counter is written. He walks with real pad input; place:true sets his position on this same '
    + 'screen for a drop the walk does not reach. The reply lists each drop with picked, method (walked, placed, missed) '
    + 'and stop (why the walk ended), the drops still on the ground (left), and the counters before and after (hearts, '
    + 'magic, rupees, bombs, arrows, small keys). It stops early when a pickup opens a text box or changes the screen: '
    + 'call rotp_wait_until, then call it again. A drop left on the ground makes the call fail.',
  destructive: true,
  args: {
    place: { type: 'boolean', label: 'set the position on this screen for a drop the walk does not reach', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const live = readLiveScreen(core);
    const before = readCounters();
    const drops = await collectDrops(core, pad, live, args.place === true);
    const left = liveDrops(core);
    const result = { drops, left, before, after: readCounters() };
    return left.length === 0
      ? { ok: true, ...result }
      : { ok: false, error: `${left.length} drop(s) still on the ground`, ...result };
  })),
});

export { collectItemsTool };
