/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { USE_FRAMES, USE_IDLE_FRAMES } from './ground-items.constants';
import { DIRECTION_OPTIONS } from './hand-play.constants';
import { ITEM_NAMES } from './item-use-tool.constants';
import { playNamedItem } from './play-named-item';
import { withPad } from './with-pad';

const itemUseTool = defineMcpTool({
  name: MCP_TOOL_NAMES.useItem,
  description: `Uses a Y item the way a player does. item is one of ${ITEM_NAMES.join(', ')}. When it is not the selected `
    + 'item, the tool selects it the way the HUD in use does. With the original HUD it opens the item menu with Start, moves the '
    + 'cursor the shortest way over the rows and columns, and closes the menu, on a failure too. With Majora, Modern, Modern '
    + 'Stream, Compact or Relic no menu opens: the item becomes the active one, as a press of its own button makes it, and for bottle '
    + 'one with something in it is taken. An item Link does not own fails at once. The tool then taps direction to face that way '
    + '(optional), holds Y for frames (3 by default; hold longer for the hookshot or the rods to finish) and runs then '
    + 'frames with nothing held (30 by default). ok means that Y was pressed with the item selected; whether the '
    + 'item hit or worked shows in before and after (hearts, magic, rupees, bombs, arrows, keys, and the bottle) and in '
    + 'rotp_list_sprites or a picture. A menu, a text box or a screen change releases the buttons at once and is named in '
    + 'interrupted, with ran as the frames played; ok is false when it came before Y was held long enough and is not a '
    + 'text or screen change the item made. An empty bottle and any item a bunny cannot use are refused. Sword, spin, dash, '
    + 'lift, throw and talking are rotp_action; a raw button sequence is rotp_press.',
  destructive: true,
  args: {
    item: { type: 'string', label: 'item name, such as hammer or hookshot' },
    direction: { type: 'string', label: 'direction to face before the item is used', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: `frames Y is held, ${USE_FRAMES} by default`, optional: true, min: 1, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: `frames run afterwards, ${USE_IDLE_FRAMES} by default`, optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => playNamedItem(core, { menu: pad, play: pad }, {
    item: toolArg.text(args.item) ?? '',
    direction: toolArg.word(args.direction, DIRECTION_OPTIONS),
    frames: toolArg.number(args.frames) ?? USE_FRAMES,
    then: toolArg.number(args.then) ?? USE_IDLE_FRAMES,
  }))),
});

export { itemUseTool };
