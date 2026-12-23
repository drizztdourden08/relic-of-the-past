/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import { getRoomChests, tilePixel } from '@rotp/navigation';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { liveDrops } from './live-drops';
import { readLiveScreen } from './read-live-screen';
import { screenChecks } from './screen-checks';

const listItemsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listItems,
  description: 'Lists what can be collected on the screen Link is on. drops are the live pickups on the ground, read from '
    + 'the sprite table: slot, kind (heart, rupee-green, bomb-1, magic-small, arrows-5, fairy, small-key, big-key, '
    + 'heart-piece and so on), world pixel position, standAt (where Link stands to touch it), the raw timer byte of the '
    + 'sprite and its floor. checks are the randomizer locations of this screen (chest, npc, standing, boss, prize, '
    + 'keyDrop, potItem, dig, bonk) with the check id, the Archipelago location name (apName), opened, and the tile and '
    + 'position when the screen data places it. chests are the chests of the room with their live opened state. A pot '
    + 'or a bush with no check behind it is not listed. rotp_collect_items gathers the drops; rotp_teleport with check '
    + 'stands Link in front of a chest on this screen.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const live = readLiveScreen(core);
    const { screen } = live;
    const chests = screen.indoors ? getRoomChests(screen.screenIndex) : [];
    return {
      ok: true,
      drops: liveDrops(core),
      checks: screenChecks(core, live, readGameState(core)),
      chests: chests.map(({ chestIndex, isBig, tile, posKnown, opened }) => ({
        chestIndex, isBig, opened, tile: posKnown ? tile : null, position: posKnown ? tilePixel(screen.origin, tile) : null,
      })),
    };
  }),
});

export { listItemsTool };
