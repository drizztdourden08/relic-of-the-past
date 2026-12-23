/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { runDevTool } from './dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const gameStateTool = defineMcpTool({
  name: MCP_TOOL_NAMES.gameState,
  description: 'Reports where the game is now: screenId and screenName of the exact screen Link stands on (one quarter of a '
    + 'large outdoor area), gameId with the game\'s own index of it, area (the index of the whole outdoor area, null indoors), '
    + 'and placeNote when the dataset has no record for the place or one room serves several places. position has '
    + 'world (world pixels), inScreen (pixels within that screen, 0 to 511), inArea (pixels within the whole loaded '
    + 'area) and tile (8 px tiles within the screen). Then facing and layer, module and submodule, whether a dialogue '
    + 'is open and its message index, health and the story stage. playState says whether a teleport can start now.',
  readOnly: true,
  run: () => runDevTool(() => ({ ok: true })),
});

export { gameStateTool };
