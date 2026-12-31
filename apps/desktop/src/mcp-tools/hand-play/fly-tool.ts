/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readBirdMap, readGameState } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { fly } from './fly/fly';
import { LANDINGS, WORLD_OPTIONS, WRONG_LANDING } from './fly/fly.constants';
import type { FlyRun } from './fly/fly.type';
import { landingWorld } from './fly/landing-world';
import { openReport } from './open-report';
import { screenPlace } from './screen-place';
import { withPad } from './with-pad';

const flyTool = defineMcpTool({
  name: MCP_TOOL_NAMES.fly,
  description: 'Flies to a landing point with the flute, the way a player does: it selects the flute, plays it, waits for the bird and '
    + 'its map, moves the selection to landing, presses A and waits until Link stands on the ground. landing is the number '
    + 'the bird map shows: 1 Death Mountain, 2 the witch\'s hut, 3 Kakariko, 4 Link\'s house, 5 the cul-de-sac south of the Eastern Palace, 6 the '
    + 'Desert of Mystery, 7 the Great Swamp, 8 the south-east shore of Lake Hylia, 9 Turtle Rock in the light world '
    + '(only with the option Ninth landing place, once Turtle Rock is open). In a seed with the option Flying the same numbers '
    + 'stand for the same spots of the dark world: pass world. The reply has to, the screen reached. When the map is open already it '
    + 'goes on from there. While the map is open every reply carries state.birdMap with selected, the number under the '
    + 'cursor. It is refused with the reason indoors, in the dark world without that option, in a special area, without an active flute, as a '
    + 'bunny, with something in hand, and while a text or a scene holds Link. A call runs 10 seconds at most: '
    + 'with partial:true the flight is under way, so call again with the same landing.',
  destructive: true,
  args: {
    landing: { type: 'number', label: `landing point, 1 to ${LANDINGS}`, min: 1, max: LANDINGS },
    world: { type: 'string', label: 'world to land in, the one Link is in by default', optional: true, options: WORLD_OPTIONS },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    openReport(core);
    const landing = toolArg.number(args.landing);
    if (landing === undefined || landing < 1 || landing > LANDINGS) return { ok: false, error: WRONG_LANDING };
    const from = screenPlace(readGameState(core));
    const world = landingWorld(core, args.world);
    const run: FlyRun = { core, pad, landing, world, frames: 0 };
    const stop = await fly(run);
    const to = screenPlace(readGameState(core));
    const result = { landing, world, frames: run.frames, from, to, selected: stop ? readBirdMap(core)?.selected ?? null : landing };
    return stop ? { ok: false, partial: stop.partial === true, ...result, error: stop.error } : { ok: true, ...result };
  })),
});

export { flyTool };
