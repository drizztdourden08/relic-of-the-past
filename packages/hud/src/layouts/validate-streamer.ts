/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { streamerWidthOf } from './streamer-width-of';
import { STREAMER_LOCKED } from './validate-layout.constants';
import { validateRoot } from './validate-root';
import type { HudContainer } from '../types/hud-node';
import type { Issues } from './validate-box';

const validateStreamer = (value: unknown, issues: Issues, seen: Set<string>): HudContainer | null => {
  const path = 'layout.streamer';
  const node = validateRoot(value, { path, locked: STREAMER_LOCKED, box: 'streamer', issues, seen });
  if (!node) return null;
  if (streamerWidthOf(node) <= 0) issues.push({ path: `${path}.size.w`, message: ISSUE.streamerWidth() });
  if (node.size?.h !== undefined) issues.push({ path: `${path}.size.h`, message: ISSUE.streamerHeight() });
  return node;
};

export { validateStreamer };
