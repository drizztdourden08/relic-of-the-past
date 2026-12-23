/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import type { DevGameState } from '@rotp/game-core';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { findExit } from './find-exit';
import { goThrough } from './go-through';
import { DIRECTION_OPTIONS, EXIT_FRAME_LIMIT } from './hand-play.constants';
import { matchesTarget } from './matches-target';
import { readLiveScreen } from './read-live-screen';
import { withPad } from './with-pad';

const placeOf = ({ screenId, screenName, gameId, position }: DevGameState): object =>
  ({ screenId, screenName, gameId, world: position.world });

const goThroughExitTool = defineMcpTool({
  name: MCP_TOOL_NAMES.goThroughExit,
  description: 'Takes an exit of the screen Link is on by holding the pad direction of that exit until the game itself '
    + 'changes screen or room, or the frame limit passes. It writes no position: the game runs its own transition. Call '
    + 'rotp_stand_at_exit with the same id first. The reply has from and to (screenId, screenName, gameId, world), '
    + 'expected (the target of the exit), frames, transitions, reason (changed, passed, dialogue, blocked, frame-limit, '
    + 'core-stopped) and matched. matched is true when the screen reached is the expected one; for an exit inside the '
    + 'same room (sameRoom) it is true when Link went through it. A false matched is a failed call. direction overrides '
    + 'the pad direction; frames is the limit, 600 by default.',
  destructive: true,
  args: {
    id: { type: 'string', label: 'exit id from rotp_list_exits' },
    direction: { type: 'string', label: 'pad direction to hold, the walk of the exit by default', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: `frame limit, ${EXIT_FRAME_LIMIT} by default`, optional: true, min: 1, max: MAX_PRESS_FRAMES },
  },
  run: (args) => runDevTool((core) => withPad(async (pad) => {
    const live = readLiveScreen(core);
    const found = findExit(live, toolArg.text(args.id));
    if ('refusal' in found) return found.refusal;
    const { exit } = found;
    const walk = toolArg.word(args.direction, DIRECTION_OPTIONS) ?? exit.walk;
    const from = placeOf(readGameState(core));
    const limit = toolArg.number(args.frames) ?? EXIT_FRAME_LIMIT;
    const crossed = await goThrough({ core, pad, live, exit, walk, limit });
    const after = readGameState(core);
    const matched = crossed.reason === 'passed' || (crossed.reason === 'changed' && matchesTarget(exit.target, after));
    const result = { from, to: placeOf(after), expected: exit.target, ...crossed, matched, exitState: exit.state };
    if (matched) return { ok: true, ...result };
    const error = crossed.reason === 'changed'
      ? `the game went to ${after.screenId ?? 'an unknown screen'}, not to the expected ${exit.target.screenId ?? exit.target.name ?? 'target'}`
      : `no screen change: ${crossed.reason} after ${crossed.frames} frames (exit state ${exit.state})`;
    return { ok: false, error, ...result };
  })),
});

export { goThroughExitTool };
