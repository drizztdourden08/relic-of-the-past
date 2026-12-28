/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { PRESS_FRAMES } from '@app/boot/input-script/input-script.constants';
import { BUTTON_NAMES, MAX_PRESS_FRAMES } from './dev-tools/dev-tools.constants';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { pressButtons } from './hand-play/press-buttons';
import { withPad } from './hand-play/with-pad';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const pressCutText = ({ frames, then }: { frames: number; then: number }): string =>
  `the time of one call was over, so the buttons were released: call again with frames:${frames} and then:${then} for the rest`;

const pressTool = defineMcpTool({
  name: MCP_TOOL_NAMES.press,
  description: `Holds pad buttons for the given frames, then runs more frames with nothing held. buttons is one or more of ${BUTTON_NAMES}, `
    + 'joined with + or spaces; leave it out to only run frames. The frames are stepped exactly, as the input-script player '
    + 'does, and the game is left paused or running as it was. The reply carries the game state after the last frame, '
    + 'so pressing A in front of a person shows dialogueOpen and the message index. A call runs 10 seconds at most: when the '
    + 'frames do not fit, the buttons are released and the reply has partial:true with left, the frames and then to call again with.',
  destructive: true,
  args: {
    buttons: { type: 'string', label: 'buttons to hold, such as A or Up+A', optional: true },
    frames: { type: 'number', label: `frames the buttons are held, ${PRESS_FRAMES} by default`, optional: true, min: 0, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: 'frames to run afterwards with nothing held, 0 by default', optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool(() => withPad(async (pad) => {
    const pressed = await pressButtons(pad, toolArg.text(args.buttons) ?? '', {
      frames: toolArg.number(args.frames) ?? PRESS_FRAMES,
      then: toolArg.number(args.then) ?? 0,
    });
    if ('error' in pressed) return { ok: false, error: pressed.error };
    const { left, ...result } = pressed;
    return left.frames + left.then === 0
      ? { ok: true, ...result }
      : { ok: false, error: pressCutText(left), partial: true, ...result, left };
  })),
});

export { pressTool };
