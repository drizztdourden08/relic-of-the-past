/* @layer renderer-app @kind logic */
import type { McpData, McpReplyEnvelope } from '@drizztdourden08/brock-mcp';
import { getModule, isCoreReady, readGameState } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { CORE_NOT_RUNNING } from './dev-tools.constants';
import type { DevToolResult } from './dev-tools.type';

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const stateOf = (core: DevCore): unknown => {
  try {
    return readGameState(core);
  } catch (error) {
    return { error: messageOf(error) };
  }
};

const toData = (value: unknown): McpData => JSON.parse(JSON.stringify(value)) as McpData;

const errorText = ({ error, nearMatches }: DevToolResult): string => {
  const near = nearMatches && nearMatches.length > 0 ? ` Near matches: ${nearMatches.join(', ')}.` : '';
  return `${error ?? 'the call was refused'}${near}`;
};

/**
 * Runs the work of a developer tool against the running core and builds its reply: the
 * work's own result plus the game state after it, so one call tells whether it worked.
 * A core that is not running, a refused call and a thrown error all answer as an error
 * whose text says what to do next.
 */
const runDevTool = async <Result extends DevToolResult>(
  work: (core: DevCore) => Result | Promise<Result>,
): Promise<McpReplyEnvelope> => {
  const core = isCoreReady() ? getModule() : null;
  if (!core) return { text: CORE_NOT_RUNNING, isError: true };
  try {
    const result = await work(core);
    const data = toData({ ...result, state: stateOf(core) });
    return result.ok ? { data } : { text: errorText(result), data, isError: true };
  } catch (error) {
    return { text: messageOf(error), data: toData({ ok: false, state: stateOf(core) }), isError: true };
  }
};

export { runDevTool };
