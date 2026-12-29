/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import type { McpImage } from '@drizztdourden08/brock-mcp';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { playTurn } from './play-turn';
import { COMMANDS_SHAPE, PICTURE_NAME } from './play-turn.constants';

const playTurnTool = defineMcpTool({
  name: MCP_TOOL_NAMES.playTurn,
  description: 'One turn of playing by looking: runs a short list of commands, pauses the game and answers with the '
    + `picture of that frozen frame, HUD and text boxes included, and a short state. ${COMMANDS_SHAPE}. Each command `
    + 'works as rotp_press, rotp_wait_until frames, rotp_walk_to (without place), rotp_use_item and rotp_action do; no '
    + 'commands is a look. The list stops early, with stopped.at (the command, from 1) and stopped.reason, when a text '
    + 'box or menu opens, the screen changes, Link is hurt, a command is refused or the 10 seconds of one call are over '
    + '(partial:true); left holds the commands not started. The game stays paused until the next driving tool, which '
    + 'leaves it paused; freeze:false lets it run again. The Triforce room, the ending and the title take press and wait '
    + 'only. A look advances one frame to redraw, and a fade or a screen change is run to its end first, so the picture '
    + 'never shows one. The reply has did, one line per command run; screen [id, name]; link [x, y] in world pixels; facing; hearts; magic; rupees; dialogue; '
    + 'sprites, the 8 nearest as [name, x, y, health, hostile]; exits, the 8 nearest as [id, x, y, state]; picture with '
    + 'path, size, origin and scale: world = origin + pixel / scale. The image is also saved as <name>.png under '
    + 'Data/screenshots.',
  destructive: true,
  args: {
    commands: { type: 'string', label: 'JSON array of commands as text, none to only look', optional: true },
    freeze: { type: 'boolean', label: 'keep the game paused afterwards, true by default', optional: true },
    name: { type: 'string', label: `picture file name without extension, ${PICTURE_NAME} by default`, optional: true },
  },
  run: async (args) => {
    const images: McpImage[] = [];
    const reply = await runDevTool((core) => playTurn(core, args, images), () => undefined);
    return images.length > 0 ? { ...reply, images } : reply;
  },
});

export { playTurnTool };
