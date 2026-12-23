/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';
import { openLocationCheck } from './open-location-check';

const checkLocationTool = defineMcpTool({
  name: MCP_TOOL_NAMES.checkLocation,
  description: 'Opens an Archipelago location by its AP name (for example "Blind\'s Hideout - Top") as if the player collected it. '
    + 'The running session reports it to the AP server on its next poll. An unknown name lists near matches.',
  destructive: true,
  args: { name: { type: 'string', label: 'Archipelago location name' } },
  run: ({ name }) => {
    const result = openLocationCheck(String(name));
    return result.ok ? { data: result } : { text: result.error, isError: true };
  },
});

export { checkLocationTool };
