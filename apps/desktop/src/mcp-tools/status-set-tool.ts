/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { statusSet } from '@rotp/game-core';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const statusSetTool = defineMcpTool({
  name: MCP_TOOL_NAMES.statusSet,
  description: 'Sets a named status of the file in play (the names rotp_status_get lists, plus room:<index>, '
    + 'overworld:<index> and event:<check>). Health, magic, rupees, bombs, arrows, keys, items, gear and bottles go through '
    + 'the game-side setter of the cheat console, which clamps the value and redoes what depends on it; that setter needs '
    + 'the cheats turned on for the profile. raw writes the byte itself with no linked effect. The reply holds the value '
    + 'before and after, read back from the core.',
  destructive: true,
  args: {
    name: { type: 'string', label: 'status name' },
    value: { type: 'string', label: 'new value as text, such as "24" or "0x18"; "0" or "1" for a one-bit status' },
    raw: { type: 'boolean', label: 'write the byte itself and skip the game-side setter', optional: true },
  },
  run: (args) => runDevTool((core) => {
    const name = toolArg.text(args.name);
    const value = toolArg.number(args.value);
    if (name === undefined) return { ok: false, error: 'name is a status name; rotp_status_get lists them' };
    if (value === undefined || value < 0) return { ok: false, error: 'value is a number from 0 up, decimal or 0x hex' };
    return statusSet(core, name, value, args.raw === true);
  }),
});

export { statusSetTool };
