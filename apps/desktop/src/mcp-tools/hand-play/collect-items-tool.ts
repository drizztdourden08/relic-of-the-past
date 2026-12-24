/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { collectDrops } from './collect-drops';
import { liveDrops } from './live-drops';
import { playLiveScreen } from './play-live-screen';
import { readCounters } from './read-counters';
import { WALK_ON_HINT } from './time-budget.constants';
import { withPad } from './with-pad';

const collectItemsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.collectItems,
  description: 'Gathers every live drop of the screen Link is on, outdoors of the whole area loaded now, by moving him onto each one, so the pickup code of the '
    + 'game runs and no counter is written. He walks with real pad input; place:true sets his position on this same '
    + 'screen for a drop the walk does not reach. The reply lists each drop with picked, method (walked, placed, missed) '
    + 'and stop (why the walk ended), the drops still on the ground (left), and the counters before and after (hearts, '
    + 'magic, rupees, bombs, arrows, small keys). It stops early when a pickup opens a text box or changes the screen: '
    + 'call rotp_wait_until, then call it again. A drop left on the ground makes the call fail; '
    + 'partial:true means the 10 seconds of one call were over, so call again.',
  destructive: true,
  args: {
    place: { type: 'boolean', label: 'set the position on this screen for a drop the walk does not reach', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const live = playLiveScreen(core);
    const before = readCounters();
    const drops = await collectDrops(core, pad, live, args.place === true);
    const left = liveDrops(core);
    const result = { partial: left.length > 0 && pad.isOutOfTime(), drops, left, before, after: readCounters() };
    if (left.length === 0) return { ok: true, ...result };
    const goOn = result.partial ? `; ${WALK_ON_HINT}` : '';
    return { ok: false, error: `${left.length} drop(s) still on the ground${goOn}`, ...result };
  })),
});

export { collectItemsTool };
