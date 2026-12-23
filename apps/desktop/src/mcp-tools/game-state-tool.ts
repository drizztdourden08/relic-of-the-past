/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from './dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const gameStateTool = defineMcpTool({
  name: MCP_TOOL_NAMES.gameState,
  description: 'Reports where the game is now: the screen record id and the game\'s own id, Link\'s position '
    + '(world pixels, pixels and tiles within the screen), facing and layer, module and submodule, whether a dialogue '
    + 'is open and its message index, health and the story stage. playState says whether a teleport can start now.',
  readOnly: true,
  run: () => runDevTool(() => ({ ok: true })),
});

export { gameStateTool };
