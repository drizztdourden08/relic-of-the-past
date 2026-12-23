/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { cheatCategoryAllowed, cheatKillAllEnemies, readLiveSprites } from '@rotp/game-core';
import type { LiveSprite } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { CORE_STOPPED, KILL_SETTLE_FRAMES, NO_COMBAT_CHEATS } from './hand-play.constants';
import { liveDrops } from './live-drops';
import { openReport } from './open-report';
import { withPad } from './with-pad';

const briefOf = ({ slot, type, world, health, immune }: LiveSprite): object => ({ slot, type, world, health, immune });

const clearScreenTool = defineMcpTool({
  name: MCP_TOOL_NAMES.clearScreen,
  description: 'Kills every enemy of the screen Link is on with the kill-all cheat of the cheat console, then runs 60 '
    + 'frames so the deaths play out and the normal drops appear. The reply lists killed and survivors (slot, sprite type, '
    + 'world position, health, immune) and the drops now on the ground. A survivor is a boss or a sprite the game marks '
    + 'immune; fight it with rotp_action and rotp_use_item. It needs the cheats and their combat category turned on '
    + 'for the profile, and fails with that reason when they are off.',
  destructive: true,
  args: {},
  run: () => runDevTool((core) => withPad(async (pad) => {
    openReport(core);
    if (!cheatCategoryAllowed('combat')) return { ok: false, error: NO_COMBAT_CHEATS };
    const before = readLiveSprites(core).filter((sprite) => sprite.hostile);
    cheatKillAllEnemies();
    if (!(await pad.hold(0, KILL_SETTLE_FRAMES))) return { ok: false, error: CORE_STOPPED };
    const after = readLiveSprites(core).filter((sprite) => sprite.hostile);
    const isAlive = (sprite: LiveSprite): boolean =>
      after.some((left) => left.slot === sprite.slot && left.type === sprite.type);
    return {
      ok: true,
      killed: before.filter((sprite) => !isAlive(sprite)).map(briefOf),
      survivors: after.map(briefOf),
      drops: liveDrops(core),
    };
  })),
});

export { clearScreenTool };
