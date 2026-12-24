/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devMemory } from '@rotp/game-core';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import {
  ITEM_SLOTS, ITEM_Y_RAM, USE_FRAMES, USE_IDLE_FRAMES,
} from './ground-items.constants';
import { DIRECTION_OPTIONS } from './hand-play.constants';
import { itemCounters } from './item-counters';
import { itemMiss } from './item-miss';
import { itemRefusal } from './item-refusal';
import { ITEM_NAMES, SELECTED_ONLY } from './item-use-tool.constants';
import { playButton } from './play-button';
import { selectItem } from './select-item';
import { withPad } from './with-pad';

const itemUseTool = defineMcpTool({
  name: MCP_TOOL_NAMES.useItem,
  description: `Uses a Y item the way a player does. item is one of ${ITEM_NAMES.join(', ')}. When it is not the selected `
    + 'item the tool opens the item menu with Start, moves the cursor the shortest way over the rows and columns of the menu, and '
    + 'closes the menu; the menu is closed again on a failure too. An item Link does not own fails before the menu opens, '
    + 'and so does every item while the Modern HUD style draws the pause menu. It then taps direction to face that way '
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
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const item = (toolArg.text(args.item) ?? '').toLowerCase();
    const slot = ITEM_SLOTS[item];
    if (slot === undefined) {
      const nearMatches = ITEM_NAMES.filter((name) => item !== '' && (name.includes(item) || item.includes(name)));
      return { ok: false, error: `unknown item "${item}": use one of ${ITEM_NAMES.join(', ')}`, nearMatches };
    }
    const refusal = await selectItem(core, pad, { item, slot }) ?? itemRefusal(core, item);
    if (refusal) return { ok: false, error: refusal, item, selectedSlot: devMemory.read(core, 'ram', ITEM_Y_RAM) };
    if (pad.isOutOfTime()) return { ok: false, error: SELECTED_ONLY, partial: true, item, selectedSlot: slot };
    const direction = toolArg.word(args.direction, DIRECTION_OPTIONS);
    const frames = toolArg.number(args.frames) ?? USE_FRAMES;
    const then = toolArg.number(args.then) ?? USE_IDLE_FRAMES;
    const before = itemCounters(core, item);
    const end = await playButton({ core, pad, play: { direction, button: 'Y', frames, idle: then } });
    const miss = itemMiss(end);
    const result = {
      item, slot, direction: direction ?? null, frames, then, ran: end.ran, interrupted: end.stop,
      partial: end.stop === 'time-limit', before, after: itemCounters(core, item),
    };
    return miss === null ? { ok: true, ...result } : { ok: false, error: miss, ...result };
  })),
});

export { itemUseTool };
