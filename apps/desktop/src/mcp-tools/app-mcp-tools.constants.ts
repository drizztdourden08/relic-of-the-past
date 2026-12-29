/* @layer renderer-app @kind constants */
import { checkLocationTool } from './check-location-tool';
import { currentScreenTool } from './current-screen-tool';
import { exclusiveTool } from './dev-tools/exclusive-tool';
import { gameStateTool } from './game-state-tool';
import {
  actionTool, clearScreenTool, collectItemsTool, flyTool, goThroughExitTool, invincibleTool, itemUseTool, listExitsTool,
  listItemsTool, listObjectsTool, listSeedChecksTool, listSpritesTool, playTurnTool, saveStateTool, screenshotTool, standAtExitTool, waitUntilTool,
  walkToTool,
} from './hand-play';
import { playTogetherTool } from './play-together-tool';
import { pressTool } from './press-tool';
import { readMemoryTool } from './read-memory-tool';
import { statusGetTool } from './status-get-tool';
import { statusSetTool } from './status-set-tool';
import { teleportTool } from './teleport-tool';
import { writeMemoryTool } from './write-memory-tool';

const DRIVING_TOOLS = [
  teleportTool, pressTool, standAtExitTool, goThroughExitTool, walkToTool, collectItemsTool, clearScreenTool,
  itemUseTool, actionTool, waitUntilTool, saveStateTool, playTurnTool, flyTool,
];

const APP_MCP_TOOLS = [
  currentScreenTool, checkLocationTool, gameStateTool, readMemoryTool, writeMemoryTool, statusGetTool, statusSetTool,
  listExitsTool, listItemsTool, listSeedChecksTool, listSpritesTool, listObjectsTool, invincibleTool, screenshotTool,
  playTogetherTool,
  ...DRIVING_TOOLS.map(exclusiveTool),
];

export { APP_MCP_TOOLS };
