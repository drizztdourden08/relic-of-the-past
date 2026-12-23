/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { readLiveScreen } from './read-live-screen';

const listExitsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listExits,
  description: 'Lists every way out of the screen Link is on now: screen edges, doors, stairs, cave and house entrances, '
    + 'holes and warp tiles. Each exit has an id that is stable for this screen, its kind and origin, the side and the '
    + 'pad direction to walk (walk), its tile and world pixel position, a tile in front of it that holds him (standTile, '
    + 'standPosition), the target (screenId, name, room or overworld number, palace), its state (open, locked-small-key, '
    + 'locked-big-key, bombable, shutter, switch-door, trap-door, needs-item, blocked), the requirements, and whether Link '
    + 'can reach it on foot from where he stands (reachable, steps in 8 px tiles, needsLedgeHop). The list comes from the '
    + 'reachability flood of the live screen, so it needs the navigation data of Developer Tools. Every door of '
    + 'a room is listed, also one the flood cannot pass, and open means he can go through it now. Pass an id to '
    + 'rotp_stand_at_exit, then to rotp_go_through_exit.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const { report, screen } = readLiveScreen(core);
    return {
      ok: true,
      screen: { indoors: screen.indoors, index: report.index, screenIndex: screen.screenIndex, origin: screen.origin },
      link: { world: report.world, tile: screen.start },
      exits: screen.exits,
    };
  }),
});

export { listExitsTool };
