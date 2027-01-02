/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readGameState } from '@rotp/game-core';
import type { DevGameState } from '@rotp/game-core';
import type { HandExitTarget } from '@rotp/navigation';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { crossMissText } from './cross-miss-text';
import { crossRefusal } from './cross-refusal';
import { goThrough } from './go-through';
import type { CrossOutcome } from './go-through.type';
import { ALREADY_ACROSS, CROSSED, DIRECTION_OPTIONS, EDGE_ORIGIN, EXIT_FRAME_LIMIT } from './hand-play.constants';
import type { ExitVisit } from './hand-play.type';
import { matchesTarget } from './matches-target';
import { screenPlace } from './screen-place';
import { shutSince } from './shut-since';
import { stepOut } from './step-out';
import { trueTarget } from './true-target';
import { withExit } from './with-exit';

const isAcross = ({ live: { screen }, quarter, exit }: ExitVisit): boolean =>
  exit.origin === EDGE_ORIGIN && exit.target?.overworld === screen.screenIndex && quarter.screen !== screen;

const isMatch = ({ reason }: CrossOutcome, target: HandExitTarget | null, after: DevGameState): boolean =>
  reason === 'passed' || (reason === 'changed' && matchesTarget(target, after));

const goThroughExitTool = defineMcpTool({
  name: MCP_TOOL_NAMES.goThroughExit,
  description: 'Takes an exit of the screen Link is on by holding the pad direction of that exit until the game itself '
    + 'changes screen or room, or the frame limit passes. It writes no position: the game runs its own transition. Call '
    + 'rotp_stand_at_exit with the same id first: an exit of another quarter of a large area is refused until Link '
    + 'stands on that quarter. The reply has from and to (screenId, screenName, gameId, world), '
    + 'expected (the target of the exit; null while a moved door was never used, and named once Link is through), frames, transitions, reason (changed, passed, dialogue, menu, blocked, '
    + 'frame-limit, time-limit, core-stopped, still-loading, link-dead, not-in-play) and matched. matched is true when '
    + 'the screen reached is the expected one; for an exit inside the same room (sameRoom) it is true when Link '
    + 'went through it. A false matched is a failed call. direction overrides the pad direction; frames is the limit, 600 by default. '
    + 'Before a hole he is steered into it, also across, so walk is only its rough side there. '
    + 'A hop off a ledge and a fall into a hole are waited for, so a hole answers after the landing in the room below. '
    + 'On the far side he takes the few steps out of the doorway or off the stair, and steppedOut is the point he reached; '
    + 'null means he stood free already. '
    + 'After 10 seconds the call ends with partial:true and reason time-limit: call again to hold on.',
  destructive: true,
  args: {
    id: { type: 'string', label: 'exit id from rotp_list_exits' },
    screen: { type: 'string', label: 'screenId of the quarter the exit is on, for a large area', optional: true },
    direction: { type: 'string', label: 'pad direction to hold, the walk of the exit by default', optional: true, options: DIRECTION_OPTIONS },
    frames: { type: 'number', label: `frame limit, ${EXIT_FRAME_LIMIT} by default`, optional: true, min: 1, max: MAX_PRESS_FRAMES },
  },
  run: (args) => withExit(args, async (visit) => {
    const { core, pad, quarter: { screenId }, exit } = visit;
    const from = screenPlace(readGameState(core));
    if (isAcross(visit)) {
      return { ok: true, from, to: from, expected: exit.target, reason: 'changed', frames: 0, transitions: 0, matched: true, note: ALREADY_ACROSS };
    }
    const refusal = crossRefusal(visit);
    if (refusal !== null) return { ok: false, error: refusal, screenId, exit };
    const walk = toolArg.word(args.direction, DIRECTION_OPTIONS) ?? exit.walk;
    const limit = toolArg.number(args.frames) ?? EXIT_FRAME_LIMIT;
    const crossed = await goThrough({ ...visit, walk, limit });
    const steppedOut = crossed.transitions > 0 && CROSSED.includes(crossed.reason) ? await stepOut(core, pad) : null;
    const after = readGameState(core);
    const behind = trueTarget(visit.live, exit);
    const matched = isMatch(crossed, behind, after);
    const result = {
      from, to: screenPlace(after), expected: matched ? behind : exit.target, ...crossed, matched, steppedOut, partial: crossed.reason === 'time-limit', exitState: exit.state,
    };
    return matched ? { ok: true, ...result } : { ok: false, error: `${crossMissText(crossed, exit, after)}${crossed.reason === 'blocked' ? shutSince(core, exit, screenId) : ''}`, ...result };
  }),
});

export { goThroughExitTool };
