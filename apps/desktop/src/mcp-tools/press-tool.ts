/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { buttonBit } from '@app/boot/input-script/button-bit';
import { PRESS_FRAMES } from '@app/boot/input-script/input-script.constants';
import { MAX_PRESS_FRAMES } from './dev-tools/dev-tools.constants';
import { pressButtons } from './dev-tools/press-buttons';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const BUTTON_NAMES = 'B Y Select Start Up Down Left Right A X L R';

/** The pad mask of a button list such as "A" or "Up+A", or the names it does not know. */
const maskOf = (buttons: string): { mask: number; unknown: string[] } => {
  const names = buttons.split(/[\s,+]+/).filter((name) => name !== '');
  const bits = names.map((name) => ({ name, bit: buttonBit(name) }));
  return {
    mask: bits.reduce((mask, { bit }) => mask | (bit ?? 0), 0),
    unknown: bits.filter(({ bit }) => bit === null).map(({ name }) => name),
  };
};

const pressTool = defineMcpTool({
  name: MCP_TOOL_NAMES.press,
  description: `Holds pad buttons for a number of frames, then runs more frames with nothing held. buttons is one or more of ${BUTTON_NAMES}, `
    + 'joined with + or spaces; leave it out to only run frames. The frames are stepped exactly, as the input-script player '
    + 'does, and the game is left paused or running as it was. The reply carries the game state after the last frame, '
    + 'so pressing A in front of a person shows dialogueOpen and the message index.',
  destructive: true,
  args: {
    buttons: { type: 'string', label: 'buttons to hold, such as A or Up+A', optional: true },
    frames: { type: 'number', label: `frames the buttons are held, ${PRESS_FRAMES} by default`, optional: true, min: 0, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: 'frames to run afterwards with nothing held, 0 by default', optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool(async () => {
    const { mask, unknown } = maskOf(toolArg.text(args.buttons) ?? '');
    if (unknown.length > 0) return { ok: false, error: `unknown button ${unknown.join(', ')}: use ${BUTTON_NAMES}` };
    const frames = toolArg.number(args.frames) ?? PRESS_FRAMES;
    const idleFrames = toolArg.number(args.then) ?? 0;
    const played = await pressButtons(mask, frames, idleFrames);
    return played
      ? { ok: true, mask, frames, idleFrames }
      : { ok: false, error: 'the core stopped taking frame steps: check that a game is loaded and the app window is alive' };
  }),
});

export { pressTool };
