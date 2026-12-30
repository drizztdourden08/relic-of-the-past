/* @layer renderer-app @kind logic */
import type { McpData, McpReplyEnvelope } from '@drizztdourden08/brock-mcp';
import { devTeleport, getModule, isCoreReady, readGameState, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { heldBy } from '../hand-play/held-by';
import { shownShelves } from '../hand-play/shelves/shown-shelves';
import { CORE_NOT_RUNNING } from './dev-tools.constants';
import type { DevToolResult } from './dev-tools.type';

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const stateOf = (core: DevCore): unknown => {
  try {
    return { ...readGameState(core), heldBy: heldBy(core) };
  } catch (error) {
    return { error: messageOf(error) };
  }
};

const lookAtShelves = (core: DevCore): boolean => {
  try {
    shownShelves.look(core);
    return true;
  } catch {
    return false;
  }
};

const toData = (value: unknown): McpData => JSON.parse(JSON.stringify(value)) as McpData;

const errorText = ({ error, nearMatches }: DevToolResult): string => {
  const near = nearMatches && nearMatches.length > 0 ? ` Near matches: ${nearMatches.join(', ')}.` : '';
  return `${error ?? 'the call was refused'}${near}`;
};

const runDevTool = async <Result extends DevToolResult>(
  work: (core: DevCore) => Result | Promise<Result>,
  stateFor: (core: DevCore) => unknown = stateOf,
): Promise<McpReplyEnvelope> => {
  const core = isCoreReady() ? getModule() : null;
  if (!core) return { text: CORE_NOT_RUNNING, isError: true };
  const { code, advice } = devTeleport.playState(core);
  if (code === TELEPORT_CODE.gateClosed) return { text: advice, isError: true };
  try {
    lookAtShelves(core);
    const result = await work(core);
    lookAtShelves(core);
    const data = toData({ ...result, state: stateFor(core) });
    return result.ok ? { data } : { text: errorText(result), data, isError: true };
  } catch (error) {
    return { text: messageOf(error), data: toData({ ok: false, state: stateFor(core) }), isError: true };
  }
};

export { runDevTool };
