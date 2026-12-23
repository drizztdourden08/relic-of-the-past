/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devMemory } from '@rotp/game-core';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { buttonMask } from './direction-mask';
import {
  FACE_TAP_FRAMES, ITEM_SLOTS, ITEM_Y_RAM, USE_FRAMES, USE_IDLE_FRAMES,
} from './ground-items.constants';
import { CORE_STOPPED, DIRECTION_OPTIONS } from './hand-play.constants';
import { openReport } from './open-report';
import { selectItem } from './select-item';
import { withPad } from './with-pad';

const ITEM_NAMES = Object.keys(ITEM_SLOTS);

const useItemTool = defineMcpTool({
  name: MCP_TOOL_NAMES.useItem,
  description: `Uses a Y item the way a player does. item is one of ${ITEM_NAMES.join(', ')}. When it is not the selected `
    + 'item the tool opens the item menu with Start, moves the cursor with Right until the game reports that item, and '
    + 'closes the menu; an item Link does not own fails with that reason. It then taps direction to face that way '
    + '(optional), holds Y for frames (3 by default; hold longer for the hookshot or the rods to finish) and runs then '
    + 'frames with nothing held (30 by default). Sword, spin, dash, lift, throw and talking are rotp_action; a raw '
    + 'button sequence is rotp_press.',
  destructive: true,
  args: {
    item: { type: 'string', label: 'item name, such as hammer or hookshot' },
    direction: { type: 'string', label: 'direction to face before the item is used', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: `frames Y is held, ${USE_FRAMES} by default`, optional: true, min: 1, max: MAX_PRESS_FRAMES },
    then: { type: 'number', label: `frames run afterwards, ${USE_IDLE_FRAMES} by default`, optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    openReport(core);
    const item = (toolArg.text(args.item) ?? '').toLowerCase();
    const slot = ITEM_SLOTS[item];
    if (slot === undefined) {
      const nearMatches = ITEM_NAMES.filter((name) => item !== '' && (name.includes(item) || item.includes(name)));
      return { ok: false, error: `unknown item "${item}": use one of ${ITEM_NAMES.join(', ')}`, nearMatches };
    }
    const refusal = await selectItem(core, pad, slot);
    if (refusal) return { ok: false, error: refusal, item, selectedSlot: devMemory.read(core, 'ram', ITEM_Y_RAM) };
    const direction = toolArg.word(args.direction, DIRECTION_OPTIONS);
    const frames = toolArg.number(args.frames) ?? USE_FRAMES;
    const then = toolArg.number(args.then) ?? USE_IDLE_FRAMES;
    const played = (direction === undefined || await pad.hold(buttonMask(direction), FACE_TAP_FRAMES))
      && (await pad.hold(buttonMask('Y'), frames)) && (await pad.hold(0, then));
    return played ? { ok: true, item, slot, direction: direction ?? null, frames, then } : { ok: false, error: CORE_STOPPED };
  })),
});

export { useItemTool };
