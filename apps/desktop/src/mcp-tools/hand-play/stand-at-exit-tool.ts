/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devTeleport } from '@rotp/game-core';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { buttonMask } from './direction-mask';
import { FACE_FRAMES, PLACE_STARTED_CHANGE, SETTLE_FRAMES } from './hand-play.constants';
import { missText } from './miss-text';
import { noStandText } from './no-stand-text';
import { moveToPoint } from './move-to-point';
import { screenMoved } from './screen-moved';
import { standCrossing } from './stand-crossing';
import { withExit } from './with-exit';

const standAtExitTool = defineMcpTool({
  name: MCP_TOOL_NAMES.standAtExit,
  description: 'Puts Link on a tile where his body fits, a few tiles in front of an exit of the screen he is on and '
    + 'outside the tiles that start the screen change, facing the exit. id is an id from rotp_list_exits. Link walks '
    + 'there with real pad input along the pathfinder route. When the walk does not arrive (nearest, no-path, blocked, '
    + 'frame-limit) the call fails with the reason, where he ended and the distance left; pass place:true to set the '
    + 'position instead, which only works on this same screen. After moving, the tool checks the game. When the game '
    + 'ran a scene from the stand tile (a big door that opens as Link comes near) or started a screen change, the tool '
    + 'waits for it and answers with to (screenId, screenName, gameId, world). Still on this screen it is ok with a '
    + 'note, and rotp_go_through_exit is next. On another screen transitionStarted is true: ok with wentThrough:true '
    + 'when that screen is the target of this exit, so rotp_go_through_exit is not needed, and a failed call when it '
    + 'is another one. It refuses an id that is not on this '
    + 'screen and lists the ids that are. A large outdoor area is four quarters with their own ids and Link walks between '
    + 'them freely: an id of his own quarter comes first, then the one other quarter that has it, and screen names the '
    + 'quarter when several do. method says walked or placed, end is where Link is. A walk longer than 10 '
    + 'seconds stops with partial:true and walk.reason time-limit: call again to walk on.',
  destructive: true,
  args: {
    id: { type: 'string', label: 'exit id from rotp_list_exits' },
    screen: { type: 'string', label: 'screenId of the quarter the exit is on, for a large area', optional: true },
    place: { type: 'boolean', label: 'set the position on this screen when walking does not arrive', optional: true },
  },
  run: (args) => withExit(args, async ({ core, pad, live, quarter, exit }) => {
    const { screenId } = quarter;
    if (!exit.standPosition) return { ok: false, error: noStandText(exit), screenId, exit };
    const moved = await moveToPoint({
      core, pad, live, point: exit.standPosition, floor: exit.standFloor ?? undefined, place: args.place === true, facing: exit.walk,
    });
    const isOnSpot = moved.method === 'placed' || moved.walk.reason === 'arrived';
    if (moved.walk.reason === 'screen-changed' || moved.placeRefusal === PLACE_STARTED_CHANGE) {
      return { ...moved, screenId, exit, ...standCrossing(core, live, exit) };
    }
    if (!isOnSpot) {
      return { ok: false, error: missText(moved), partial: moved.walk.reason === 'time-limit', ...moved, screenId, exit };
    }
    if (devTeleport.playState(core).facing !== exit.walk) await pad.hold(buttonMask(exit.walk), FACE_FRAMES);
    await pad.hold(0, SETTLE_FRAMES);
    if (screenMoved(core, live)) return { ...moved, screenId, exit, facing: exit.walk, ...standCrossing(core, live, exit) };
    const end = devTeleport.playState(core).world;
    return { ok: true, transitionStarted: false, wentThrough: false, ...moved, end, facing: exit.walk, screenId, exit };
  }),
});

export { standAtExitTool };
