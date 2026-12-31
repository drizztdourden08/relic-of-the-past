/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { playNote } from './play-note';
import { readLiveScreen } from './read-live-screen';

const listExitsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listExits,
  description: 'Lists every way out of the screen Link is on now: screen edges, doors, stairs, cave and house entrances, holes, warp tiles and whirlpools. '
    + 'special:N is the way into a special area (the Master Sword meadow, the camp under the bridge, the river of the Zora), special:back leads out of it. '
    + 'Each exit has an id that stays the same while Link is in the room or area, its kind and origin, the side and the pad '
    + 'direction to walk (walk), its tile and world pixel position, a free spot before it (standTile, standPosition, standFloor), '
    + 'the target (screenId, name, room or overworld number, palace; the real shop or house behind a door that shares its '
    + 'room; isMoved marks a door this seed leads elsewhere, and the target is the real place behind it once Link has used the door; until '
    + 'then neverUsed is true and the target is null), and its state: open, locked-small-key, locked-big-key, bombable, shutter, switch-door, trap-door, needs-item, blocked, '
    + 'or closed for an entrance that stays shut until an event of this area happens. open means he walks there and through it '
    + 'now. opens says what opens a shut door, such as the floor switch at a point, the enemies to defeat or a key. '
    + 'inTheWay lists what stands between Link and the exit, in order: bush, pot, light-rock, push-block, bombable wall, '
    + 'shutter, deep-water, ledge, pit, each with position, needs (the item), has (whether Link has it) and opens. An empty inTheWay on a '
    + 'blocked exit means no way on foot leads there from this part of the place. reachable, steps (8 px tiles, a ledge jump counts '
    + '60) and needsLedgeHop tell the way. The routes come from the game\'s own movement of Link, on both floors of a room, so '
    + 'ledges he jumps down, tunnels, doorways, stairs and water count. '
    + 'Outdoors a large area is loaded as four quarters he walks between without a screen change: '
    + 'quarters lists them, the exits of all four are listed with his own quarter first, and the screenId of an exit '
    + 'says which quarter it is on. Tiles count from the corner of that quarter, and an id can repeat on another '
    + 'quarter, so pass screen with it. The edges between quarters are listed too. playNote says '
    + 'why the list can be wrong when the game is not in normal play. Pass an id to '
    + 'rotp_stand_at_exit, then to rotp_go_through_exit.',
  readOnly: true,
  args: {
    spoil_unused_doors: { type: 'boolean', label: 'for a test of the seed itself, never while playing: tells where the unused doors lead', optional: true },
  },
  run: (args) => runDevTool((core) => {
    const { report, start, screen, quarters } = readLiveScreen(core, args.spoil_unused_doors === true);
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
