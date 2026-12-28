/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { collectDrops } from './collect-drops';
import { collectMissText } from './collect-miss-text';
import { passFade } from './pass-fade';
import { playLiveScreen } from './play-live-screen';
import { readCounters } from './read-counters';
import { withPad } from './with-pad';

const collectItemsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.collectItems,
  description: 'Gathers every live drop of the screen Link is on, outdoors of the whole area loaded now, by moving him '
    + 'to each one, nearest first, so the pickup code of the game runs and no counter is written. He walks with real pad '
    + 'input, and a drop out of walking reach never stops the others. place:true then sets his position on this same '
    + 'screen at a spot beside each drop left, and back again when he could not walk away from there. The reply lists '
    + 'each drop with picked, method (walked, placed, missed), stop (why the walk ended) and, when it was not picked, '
    + 'reason; the drops still on the ground with their reason (left); and the counters before and after (hearts, magic, '
    + 'rupees, bombs, arrows, small keys). It stops early when a pickup opens a text box: call rotp_wait_until, then call '
    + 'it again. A drop not picked makes the call fail. stranded says that Link could not be set back, with the place to '
    + 'go to (home). partial:true means the 10 seconds of one call were over, so call again.',
  destructive: true,
  args: {
    place: { type: 'boolean', label: 'set the position on this screen for a drop the walk does not reach', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    await passFade(core, pad);
    const live = playLiveScreen(core);
    const before = readCounters();
    const isPlaced = args.place === true;
    const { stranded, ...round } = await collectDrops(core, pad, live, isPlaced);
    const partial = round.left.length > 0 && pad.isOutOfTime();
    const result = { partial, ...round, before, after: readCounters(), ...(stranded ? { stranded } : {}) };
    const error = collectMissText({ stranded, ...round }, isPlaced, partial);
    return error ? { ok: false, error, ...result } : { ok: true, ...result };
  })),
});

export { collectItemsTool };
