/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { actionRefusal } from './action-refusal';
import { ACTION_NAMES } from './action-tool.constants';
import { ACTIONS } from './ground-items.constants';
import { DIRECTION_OPTIONS } from './hand-play.constants';
import { playAction } from './play-action';
import { withPad } from './with-pad';

const actionTool = defineMcpTool({
  name: MCP_TOOL_NAMES.action,
  description: `Plays a named move with real pad input. action is one of ${ACTION_NAMES.join(', ')}: sword taps B, spin `
    + 'holds B until the charge is full and lets go, dash holds A so Link runs the way he faces (boots needed), lift and '
    + 'throw tap A in front of a pot, bush or rock, interact taps A to talk, read or open a chest. direction taps that '
    + 'way first so Link faces it. The reply has effect, what the game did (screen-change, item, dialogue, '
    + 'dialogue-closed, lifted, released, moved or none), carrying, from and to. dash, lift, throw and interact fail '
    + 'when the game did not do the move; sword and spin only say the swing was played, so read rotp_list_sprites for a '
    + 'hit. Every move needs normal play, except interact, which also answers an open text box. frames overrides how long '
    + 'the button is held and then how many frames run afterwards. A menu, a text box or a screen change ends the move '
    + 'within two frames: the buttons are released, interrupted names it (null when the move played out) and ran is the '
    + 'frames played. It counts as ok only when it is a result the move can have, such as the text of interact. Y items such as the hammer are rotp_use_item; '
    + 'anything else is rotp_press.',
  destructive: true,
  args: {
    action: { type: 'string', label: `move name: ${ACTION_NAMES.join(', ')}` },
    direction: { type: 'string', label: 'direction to face first', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: 'frames the button is held', optional: true, min: 1, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: 'frames run afterwards with nothing held', optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const action = (toolArg.text(args.action) ?? '').toLowerCase();
    const recipe = ACTIONS[action];
    if (!recipe) {
      const nearMatches = ACTION_NAMES.filter((name) => action !== '' && (name.includes(action) || action.includes(name)));
      return { ok: false, error: `unknown action "${action}": use one of ${ACTION_NAMES.join(', ')}`, nearMatches };
    }
    const refusal = actionRefusal(core, action);
    if (refusal) return { ok: false, error: refusal, action };
    return playAction({
      core,
      pad,
      action,
      play: {
        direction: toolArg.word(args.direction, DIRECTION_OPTIONS),
        button: recipe.button,
        frames: toolArg.number(args.frames) ?? recipe.frames,
        idle: toolArg.number(args.then) ?? recipe.then,
      },
    });
  })),
});

export { actionTool };
