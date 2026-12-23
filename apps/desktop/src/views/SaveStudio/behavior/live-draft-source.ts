/* @layer renderer-components @kind logic */
import { LIVE_KEY_SUFFIX } from './live-apply.constants';
import type { LiveRead } from './live-apply.type';
import type { DraftSource } from './studio-tab.type';

/** The block a draft of the file in play starts from: the one the running game holds in memory. */
const liveDraftSource = ({ key, block }: LiveRead): DraftSource | null => (
  key === null || block === null ? null : { key: `${key}${LIVE_KEY_SUFFIX}`, block }
);

export { liveDraftSource };
