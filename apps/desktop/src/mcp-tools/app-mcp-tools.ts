/* @layer renderer-app @kind data */
import { checkLocationTool } from './check-location-tool';
import { currentScreenTool } from './current-screen-tool';
import { gameStateTool } from './game-state-tool';
import { pressTool } from './press-tool';
import { readMemoryTool } from './read-memory-tool';
import { statusGetTool } from './status-get-tool';
import { statusSetTool } from './status-set-tool';
import { teleportTool } from './teleport-tool';
import { writeMemoryTool } from './write-memory-tool';

const APP_MCP_TOOLS = [
  currentScreenTool, checkLocationTool, teleportTool, gameStateTool, readMemoryTool, writeMemoryTool, statusGetTool,
  statusSetTool, pressTool,
];

export { APP_MCP_TOOLS };
