/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { LAYER_OPTIONS } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { walkToLive } from './walk-to-live';
import { withPad } from './with-pad';

const walkToTool = defineMcpTool({
  name: MCP_TOOL_NAMES.walkTo,
  description: 'Walks Link to a point of the screen he is on, with real pad input along the pathfinder route. Outdoors that is '
    + 'the whole area loaded now, all four quarters of a large one. x and y are world pixels, the same frame as '
    + 'position.world of rotp_game_state and the positions of rotp_list_exits and rotp_list_items. '
    + 'He jumps down ledges, takes stairs and doors inside the room, swims with the Flippers and goes around people. floor picks '
    + 'the upper or lower floor of a room, where both lie over each other. The reply says where he ended (end), how far '
    + 'that is from the point in pixels (walk.distance) and why he stopped (walk.reason): arrived (within 2 pixels), '
    + 'nearest, blocked, no-path, screen-changed, dialogue, menu, not-in-play, frame-limit, held (by a scene), time-limit or core-stopped. '
    + 'blocked carries walk.by, what stopped him. '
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
    floor: { type: 'string', label: 'floor of the room, his own reach decides by default', optional: true, options: LAYER_OPTIONS },
    place: { type: 'boolean', label: 'set the position on this screen when walking does not arrive', optional: true },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const x = toolArg.number(args.x);
    const y = toolArg.number(args.y);
    if (x === undefined || y === undefined) return { ok: false, error: 'x and y are world pixels, as numbers' };
    return walkToLive(core, pad, { point: { x, y }, floor: toolArg.word(args.floor, LAYER_OPTIONS), place: args.place === true });
  })),
});

export { walkToTool };
