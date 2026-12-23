/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { buttonMask } from './direction-mask';
import { ACTIONS, FACE_TAP_FRAMES } from './ground-items.constants';
import { CORE_STOPPED, DIRECTION_OPTIONS } from './hand-play.constants';
import { openReport } from './open-report';
import { withPad } from './with-pad';

const ACTION_NAMES = Object.keys(ACTIONS);

const actionTool = defineMcpTool({
  name: MCP_TOOL_NAMES.action,
  description: `Plays a named move with real pad input. action is one of ${ACTION_NAMES.join(', ')}: sword taps B, spin `
    + 'holds B until the charge is full and lets go, dash holds A so Link runs the way he faces (boots needed), lift and '
    + 'throw tap A in front of a pot, bush or rock, interact taps A to talk, read or open a chest. direction taps that '
    + 'way first so Link faces it. frames overrides how long the button is held and then how many frames run '
    + 'afterwards. Y items such as the hammer are rotp_use_item; anything else is rotp_press.',
  destructive: true,
  args: {
    action: { type: 'string', label: `move name: ${ACTION_NAMES.join(', ')}` },
    direction: { type: 'string', label: 'direction to face first', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: 'frames the button is held', optional: true, min: 1, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: 'frames run afterwards with nothing held', optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    openReport(core);
    const action = (toolArg.text(args.action) ?? '').toLowerCase();
    const recipe = ACTIONS[action];
    if (!recipe) {
      const nearMatches = ACTION_NAMES.filter((name) => action !== '' && (name.includes(action) || action.includes(name)));
      return { ok: false, error: `unknown action "${action}": use one of ${ACTION_NAMES.join(', ')}`, nearMatches };
    }
    const direction = toolArg.word(args.direction, DIRECTION_OPTIONS);
    const frames = toolArg.number(args.frames) ?? recipe.frames;
    const then = toolArg.number(args.then) ?? recipe.then;
    const played = (direction === undefined || await pad.hold(buttonMask(direction), FACE_TAP_FRAMES))
      && (await pad.hold(buttonMask(recipe.button), frames)) && (await pad.hold(0, then));
    return played
      ? { ok: true, action, button: recipe.button, direction: direction ?? null, frames, then }
      : { ok: false, error: CORE_STOPPED };
  })),
});

export { actionTool };
