/* @layer renderer-components @kind logic */
import { LIVE_KEY_SUFFIX } from './live-apply.constants';
import type { LiveRead } from './live-apply.type';
import type { DraftSource } from './studio-tab.type';

const liveDraftSource = ({ key, block }: LiveRead): DraftSource | null => (
  key === null || block === null ? null : { key: `${key}${LIVE_KEY_SUFFIX}`, block }
);

export { liveDraftSource };
