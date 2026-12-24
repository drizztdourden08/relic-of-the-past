/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readLiveSprites, readPlacedSprites } from '@rotp/game-core';
import { getActorByGameId } from '@rotp/game-data';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { openReport } from './open-report';
import { playNote } from './play-note';

const nameOf = (type: number): string | null => getActorByGameId({ spriteType: type })?.name ?? null;

const listSpritesTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listSprites,
  description: 'Lists the sprites of the screen Link is on: enemies, bosses, people, switches, levers and pickups. '
    + 'sprites are the ones in play: slot, type, name (null when the data has none), state (9 is active), world pixel '
    + 'position, height above the ground in pixels, floor, health, hostile (it hurts Link), immune, boss, '
    + 'and drop for a pickup. Read it before and after a sword swing or an item to see whether the hit landed: '
    + 'health goes down or the sprite is gone. The health of a '
    + 'boss with several parts is spread over its slots. asleep are the sprites placed on an outdoor area that the game '
    + 'has not started yet because Link is too far away, over the whole large area. Indoors every '
    + 'sprite of the room is started at once. playNote says why the list can be wrong when the game is not in normal play.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const report = openReport(core);
    return {
      ok: true,
      playNote: playNote(report),
      sprites: readLiveSprites(core).map((sprite) => ({ ...sprite, name: nameOf(sprite.type) })),
      asleep: readPlacedSprites(core, report)
        .filter(({ started }) => !started)
        .map(({ type, world }) => ({ type, name: nameOf(type), world })),
    };
  }),
});

export { listSpritesTool };
