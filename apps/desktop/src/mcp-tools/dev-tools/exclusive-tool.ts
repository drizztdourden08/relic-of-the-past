/* @layer renderer-app @kind logic */
import type { McpToolDef } from '@drizztdourden08/brock-mcp';

const driver: { name: string | null } = { name: null };

const busyText = (running: string): string =>
  `nothing was done: ${running} is still driving the game, and one tool drives it at a time. It ends by itself within a `
  + 'few seconds, also when its answer was lost; then read rotp_game_state and call again';

const exclusiveTool = (tool: McpToolDef): McpToolDef => ({
  ...tool,
  run: async (args, call) => {
    if (driver.name !== null) return { text: busyText(driver.name), isError: true };
    driver.name = tool.name;
    try {
      return await tool.run(args, call);
    } finally {
      driver.name = null;
    }
  },
});

export { exclusiveTool };
