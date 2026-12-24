/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { statusGet } from '@rotp/game-core';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const statusGetTool = defineMcpTool({
  name: MCP_TOOL_NAMES.statusGet,
  description: 'Reads a named status of the file in play: stage, world, follower, health, max-health, magic, rupees, bombs, '
    + 'arrows, keys, an item or gear name (bow, hookshot, sword, gloves, bottle-1 and so on), pendants, crystals, '
    + 'room:<index> for a room\'s flags, overworld:<index> for an overworld screen\'s flags, or event:<check id, name or bit> '
    + 'for a story-event ledger bit. Without a name it lists every fixed status with its value and what it means. '
    + 'An unknown name answers with near matches.',
  readOnly: true,
  args: { name: { type: 'string', label: 'status name; leave out to list them all', optional: true } },
  run: (args) => runDevTool((core) => statusGet(core, toolArg.text(args.name))),
});

export { statusGetTool };
