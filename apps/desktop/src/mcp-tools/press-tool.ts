/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { buttonBit } from '@app/boot/input-script/button-bit';
import { PRESS_FRAMES } from '@app/boot/input-script/input-script.constants';
import { BUTTON_NAMES, MAX_PRESS_FRAMES } from './dev-tools/dev-tools.constants';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { holdWhileTime } from './hand-play/hold-while-time';
import { withPad } from './hand-play/with-pad';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const maskOf = (buttons: string): { mask: number; unknown: string[] } => {
  const names = buttons.split(/[\s,+]+/).filter((name) => name !== '');
  const bits = names.map((name) => ({ name, bit: buttonBit(name) }));
  return {
    mask: bits.reduce((mask, { bit }) => mask | (bit ?? 0), 0),
    unknown: bits.filter(({ bit }) => bit === null).map(({ name }) => name),
  };
};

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
    const { mask, unknown } = maskOf(toolArg.text(args.buttons) ?? '');
    if (unknown.length > 0) return { ok: false, error: `unknown button ${unknown.join(', ')}: use ${BUTTON_NAMES}` };
    const frames = toolArg.number(args.frames) ?? PRESS_FRAMES;
    const idleFrames = toolArg.number(args.then) ?? 0;
    const held = await holdWhileTime(pad, mask, frames);
    const idled = await holdWhileTime(pad, 0, idleFrames);
    const left = { frames: frames - held, then: idleFrames - idled };
    const result = { mask, frames: held, idleFrames: idled };
    return left.frames + left.then === 0
      ? { ok: true, ...result }
      : { ok: false, error: pressCutText(left), partial: true, ...result, left };
  })),
});

export { pressTool };
