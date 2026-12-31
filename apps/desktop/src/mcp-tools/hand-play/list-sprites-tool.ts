/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readLiveSprites, readPlacedSprites } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { bossFight } from './fight/boss-fight';
import { hitCount } from './fight/hit-count';
import { liveName } from './live-name';
import { openReport } from './open-report';
import { playNote } from './play-note';
import { spriteName } from './sprite-name';

const listSpritesTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listSprites,
  description: 'Lists the sprites of the screen Link is on: enemies, bosses, people, switches, levers and pickups. '
    + 'sprites are the ones in play: slot, type, name (null when the data has none; a person or an enemy of a mod has its own name and the mod), state (9 is active), world pixel '
    + 'position, height above the ground in pixels, floor, health, hostile (it hurts Link), asleep (an enemy that does not move yet), immune, boss, '
    + 'and drop for a pickup. Read it before and after a sword swing or an item to see whether the hit landed: '
    + 'health goes down or the sprite is gone. hits on an enemy is how many blows of the sword Link holds are left; null means the '
    + 'sword does nothing, and hurtBy names what does. boss is the fight that is on, else null: phase of phases, hitsLeft where the '
    + 'game counts blows, a note, and parts with health, hits and canBeHit (false while nothing hurts that part). The list asleep are the sprites placed on an outdoor area that the game '
    + 'has not started yet because Link is too far away, over the whole large area. Indoors every '
    + 'sprite of the room is started at once. playNote says why the list can be wrong when the game is not in normal play.',
  readOnly: true,
  args: {},
  run: () => runDevTool((core) => {
    const report = openReport(core);
    return {
      ok: true,
      playNote: playNote(report),
      sprites: readLiveSprites(core).map((sprite) => ({
        ...sprite, name: liveName(core, sprite), ...(sprite.hostile || sprite.asleep ? hitCount(core, sprite) : {}),
      })),
      boss: bossFight(core),
      asleep: readPlacedSprites(core, report)
        .filter(({ started }) => !started)
        .map(({ type, world }) => ({ type, name: spriteName(type), world })),
    };
  }),
});

export { listSpritesTool };
