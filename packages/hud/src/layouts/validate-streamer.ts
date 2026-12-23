/* @layer shared-hud @kind logic */
import { streamerWidthOf } from './streamer-width-of';
import { STREAMER_LOCKED } from './validate-layout.constants';
import { validateRoot } from './validate-root';
import type { HudContainer } from '../types/hud-node';
import type { Issues } from './validate-box';

const validateStreamer = (value: unknown, issues: Issues, seen: Set<string>): HudContainer | null => {
  const path = 'layout.streamer';
  const node = validateRoot(value, { path, locked: STREAMER_LOCKED, box: 'streamer panel', issues, seen });
  if (!node) return null;
  if (streamerWidthOf(node) <= 0) issues.push(`${path}.size.w: the panel needs a width in pixels above zero`);
  if (node.size?.h !== undefined) issues.push(`${path}.size.h: the panel is always as high as the play area`);
  return node;
};

export { validateStreamer };
