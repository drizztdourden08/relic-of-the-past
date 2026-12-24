/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { cheatCategoryAllowed, cheatSetExtraArmorPct, getExtraArmorPct } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { FULL_ARMOR_PCT, NO_COMBAT_CHEATS } from './hand-play.constants';
import { openReport } from './open-report';

const invincibleTool = defineMcpTool({
  name: MCP_TOOL_NAMES.invincible,
  description: 'Turns invincibility on or off for the game in play. It sets the damage-taken rule of the cheat console to '
    + 'full armor, which the core applies to every hit until it is turned off, and the app remembers the rule for the '
    + 'profile. Leave on out to read the current setting. Falls into a pit still move Link. It needs the cheats and '
    + 'their combat category turned on for the profile, and fails with that reason when they are off.',
  destructive: true,
  args: {
    on: { type: 'boolean', label: 'true for no damage, false for normal damage; leave out to only read', optional: true },
  },
  run: (args) => runDevTool((core) => {
    openReport(core);
    if (!cheatCategoryAllowed('combat')) return { ok: false, error: NO_COMBAT_CHEATS };
    if (typeof args.on === 'boolean') cheatSetExtraArmorPct(args.on ? FULL_ARMOR_PCT : 0);
    return { ok: true, invincible: getExtraArmorPct() >= FULL_ARMOR_PCT, extraArmorPct: getExtraArmorPct() };
  }),
});

export { invincibleTool };
