/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { teleportInFront, teleportTo } from '@rotp/game-core';
import {
  FACING_OPTIONS, LAYER_OPTIONS, MAX_PRESS_FRAMES, UNIT_OPTIONS, WORLD_OPTIONS,
} from './dev-tools/dev-tools.constants';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const NO_TARGET = 'pass screen, or actor or check to stand in front of one; rotp_game_state gives the current screen id';

const teleportTool = defineMcpTool({
  name: MCP_TOOL_NAMES.teleport,
  description: 'Puts Link on a screen through the game\'s own loaders, then at a position with a facing. '
    + 'screen is a screen record id, a screen name, overworld:<index> or room:<index>[:<entrance>]. '
    + 'x and y are pixels (or 8 px tiles with unit) from the top-left corner of the screen; without them Link keeps the arrival spot. '
    + 'actor or check stands Link beside that person or under that chest, facing it, so a press of A reaches it. '
    + 'A wall, pit, ledge or deep water is refused with the nearest valid position; force places him anyway. '
    + 'The reply carries the game state after the move.',
  destructive: true,
  args: {
    screen: { type: 'string', label: 'screen record id, name, overworld:<index> or room:<index>[:<entrance>]', optional: true },
    x: { type: 'number', label: 'x within the screen', optional: true, min: 0 },
    y: { type: 'number', label: 'y within the screen', optional: true, min: 0 },
    unit: { type: 'string', label: 'unit of x and y, px by default', optional: true, options: UNIT_OPTIONS },
    facing: { type: 'string', label: 'direction Link faces', optional: true, options: FACING_OPTIONS },
    actor: { type: 'string', label: 'actor record id or name to stand in front of', optional: true },
    check: { type: 'string', label: 'check record id or name to stand in front of', optional: true },
    force: { type: 'boolean', label: 'place Link on an invalid position, for a bug reproduction', optional: true },
    reload: { type: 'boolean', label: 'load the screen again even when Link is already on it', optional: true },
    layer: { type: 'string', label: 'floor layer indoors, the arrival layer by default', optional: true, options: LAYER_OPTIONS },
    world: { type: 'string', label: 'world of an overworld:<index> target', optional: true, options: WORLD_OPTIONS },
    wait: { type: 'number', label: 'frames the game may run first to finish a load or a scroll', optional: true, min: 0, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => {
    const screen = toolArg.text(args.screen);
    const actor = toolArg.text(args.actor);
    const check = toolArg.text(args.check);
    const reload = args.reload === true;
    const waitFrames = toolArg.number(args.wait);
    if (actor !== undefined || check !== undefined) {
      return teleportInFront(core, { actor, check, screen, reload, waitFrames });
    }
    if (screen === undefined) return { ok: false, error: NO_TARGET };
    return teleportTo(core, {
      screen,
      x: toolArg.number(args.x),
      y: toolArg.number(args.y),
      unit: toolArg.word(args.unit, UNIT_OPTIONS),
      facing: toolArg.word(args.facing, FACING_OPTIONS),
      force: args.force === true,
      reload,
      layer: toolArg.word(args.layer, LAYER_OPTIONS),
      world: toolArg.word(args.world, WORLD_OPTIONS),
      waitFrames,
    });
  }),
});

export { teleportTool };
