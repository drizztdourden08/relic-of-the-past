/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { missText } from './miss-text';
import { moveToPoint } from './move-to-point';
import { offAreaText } from './off-area-text';
import { onScreen } from './on-screen';
import { playLiveScreen } from './play-live-screen';
import { withPad } from './with-pad';

const walkToTool = defineMcpTool({
  name: MCP_TOOL_NAMES.walkTo,
  description: 'Walks Link to a point of the screen he is on, with real pad input along the pathfinder route. Outdoors that is '
    + 'the whole area loaded now, all four quarters of a large one. x and y are world pixels, the same frame as '
    + 'position.world of rotp_game_state and the positions of rotp_list_exits and rotp_list_items. '
    + 'The route only uses tiles where his body fits. The reply says where he ended (end), how far '
    + 'that is from the point in pixels (walk.distance) and why he stopped (walk.reason): arrived (within 2 pixels), '
    + 'nearest, blocked, no-path, screen-changed, dialogue, menu, not-in-play, frame-limit, time-limit or core-stopped. '
    + 'nearest means his body does not fit at the point, so he stands on the closest tile that holds him (walk.aim, '
    + 'its tile counted from the corner of its own screenId) and walk.misfit says what is in the way (wall, pit, ledge, '
    + 'deep-water, trigger-tile or out-of-bounds); '
    + 'the call is ok only when that tile covers the point (walk.aim.covers). walk.heartsLost is the health '
    + 'lost on the way, in hearts, 0 for none. place:true sets the position on this same screen when the walk does not '
    + 'arrive. A walk longer than 10 seconds stops with partial:true and walk.reason time-limit: call again to walk on.',
  destructive: true,
  args: {
    x: { type: 'number', label: 'world x in pixels' },
    y: { type: 'number', label: 'world y in pixels' },
    place: { type: 'boolean', label: 'set the position on this screen when walking does not arrive', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const x = toolArg.number(args.x);
    const y = toolArg.number(args.y);
    if (x === undefined || y === undefined) return { ok: false, error: 'x and y are world pixels, as numbers' };
    const live = playLiveScreen(core);
    if (!onScreen(live, { x, y })) {
      return { ok: false, error: offAreaText(live), areaOrigin: live.ground.origin };
    }
    const moved = await moveToPoint({ core, pad, live, point: { x, y }, place: args.place === true });
    return moved.method === 'missed'
      ? { ok: false, error: missText(moved), partial: moved.walk.reason === 'time-limit', target: { x, y }, ...moved }
      : { ok: true, arrived: moved.method === 'placed' || moved.walk.reason === 'arrived', target: { x, y }, ...moved };
  })),
});

export { walkToTool };
