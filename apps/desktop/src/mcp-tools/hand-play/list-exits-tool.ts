/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { playNote } from './play-note';
import { readLiveScreen } from './read-live-screen';

const listExitsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listExits,
  description: 'Lists every way out of the screen Link is on now: screen edges, doors, stairs, cave and house entrances, '
    + 'holes and warp tiles. Each exit has an id that is stable for this screen, its kind and origin, the side and the '
    + 'pad direction to walk (walk), its tile and world pixel position, a tile in front of it that holds him (standTile, '
    + 'standPosition), the target (screenId, name, room or overworld number, palace), its state (open, locked-small-key, '
    + 'locked-big-key, bombable, shutter, switch-door, trap-door, needs-item, blocked, '
    + 'or closed for an entrance that stays shut until an event of this area happens, such as a medallion used or a wall '
    + 'bombed), the requirements, and whether Link can reach it on foot from where he stands (reachable, steps in 8 px tiles, needsLedgeHop). The list comes from the '
    + 'reachability flood of the live screen, so it needs the navigation data of Developer Tools. Every door of '
    + 'a room is listed, also one the flood cannot pass, and open means he can go through it now. screen names the exact '
    + 'screen Link is on. Outdoors a large area is loaded as four quarters he walks between without a screen change: '
    + 'quarters lists them, the exits of all four are listed with his own quarter first, and the screenId of an exit '
    + 'says which quarter it is on. Tiles count from the corner of that quarter, and an id can repeat on another '
    + 'quarter, so pass screen with it. The edges between quarters are listed too. playNote says '
    + 'why the list can be wrong when the game is not in normal play. Pass an id to '
    + 'rotp_stand_at_exit, then to rotp_go_through_exit.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const { report, start, screen, quarters } = readLiveScreen(core);
    const { screenId, screenName, area } = readGameState(core);
    return {
      ok: true,
      playNote: playNote(report),
      screen: {
        screenId, screenName, area, indoors: screen.indoors, index: report.index, screenIndex: screen.screenIndex, origin: screen.origin,
      },
      link: { world: report.world, tile: start },
      quarters: quarters.map(({ screenId: id, screen: quarter }) => ({
        screenId: id, screenIndex: quarter.screenIndex, origin: quarter.origin, linkIsHere: quarter === screen,
      })),
      exits: quarters.flatMap(({ screenId: id, screen: quarter }) => quarter.exits.map((exit) => ({ screenId: id, ...exit }))),
    };
  }),
});

export { listExitsTool };
