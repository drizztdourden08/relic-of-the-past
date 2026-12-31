/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import { getRoomChests } from '@rotp/navigation';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { floorSpot } from './floor-spot';
import { liveDrops } from './live-drops';
import { playNote } from './play-note';
import { readLiveScreen } from './read-live-screen';
import { screenChecks } from './screen-checks';
import { NO_SPOT } from './screen-checks.constants';

const listItemsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listItems,
  description: 'Lists what can be collected on the screen Link is on. drops are the live pickups on the ground, read from '
    + 'the sprite table: slot, kind (heart, rupee-green, bomb-1, magic-small, arrows-5, fairy, small-key, big-key, '
    + 'heart-piece and so on), world pixel position, standAt (where Link stands to touch it), the raw timer byte of the '
    + 'sprite, its floor and its height above the ground in pixels. checks are the randomizer locations of this exact '
    + 'screen, one quarter of a large area, with the check id, the Archipelago location name (apName), opened, '
    + 'and the tile, floor and position when the screen data places it. '
    + 'somewhereInArea marks a check known only for the whole large area. '
    + 'filedUnder names the other screen a check belongs to when several places use this same room. A shop shelf carries shop: '
    + 'side, sold (steps bought), soldOut, item and price of the offer on the shelf now (null when sold out or not seen yet; a disguised trap goes by its looks, a table of a mod changes the price, and what a rule of a mod changes is not told) and the live '
    + 'position; stand touching it and press A to buy. A fairy pond carries pond: the rung, what it asks for, and the item once it is taken. '
    + 'chests are the chests of the room with their live opened state. floor tells the upper from the lower floor of a '
    + 'room; reachable says whether Link walks to it now, on either floor. When he does not, inTheWay names what is between, '
    + 'in order: bush, pot, light-rock, push-block, bombable wall, shutter and so on, with position, needs (the item) and opens. '
    + 'The Digging Game carries dig: gameOn, digs made, prizeOut and the spots dug. '
    + 'hiddenUntil is on a chest the room has not shown yet and says what shows it. A pot or a bush with no check behind it is not listed. '
    + 'playNote says why the lists can be wrong when the game is not in normal play. rotp_collect_items gathers the '
    + 'drops; rotp_teleport with check stands Link in front of a chest on this screen.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const live = readLiveScreen(core);
    const { screen } = live;
    const chests = screen.indoors ? getRoomChests(screen.screenIndex) : [];
    return {
      ok: true,
      playNote: playNote(live.report),
      drops: liveDrops(core),
      checks: screenChecks(core, live, readGameState(core)),
      chests: chests.map(({ chestIndex, isBig, tile, posKnown, opened }) => ({
        chestIndex, isBig, opened, ...(posKnown ? floorSpot(screen.origin, tile) : NO_SPOT),
      })),
    };
  }),
});

export { listItemsTool };
