/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { statusValue } from '../status-value';
import { TOOL_STATUS } from './owned-tools.constants';

const hasTool = (core: DevCore, needs: string | null): boolean | null => {
  if (needs === null) return null;
  const ways = TOOL_STATUS[needs];
  return ways ? ways.some(({ status, from }) => (statusValue(core, status) ?? 0) >= from) : null;
};

export { hasTool };
