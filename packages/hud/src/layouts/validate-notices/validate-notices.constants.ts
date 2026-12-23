/* @layer shared-hud @kind constants */
import type { HudNoticeAnchor, HudNoticeStack } from '../../types/hud-notices';

const NOTICE_ANCHORS: readonly HudNoticeAnchor[] = [
  'top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right',
];

const NOTICE_STACKS: readonly HudNoticeStack[] = ['down', 'up'];

const NOTICES_PATH = 'layout.notices';

const NOTICE_LENGTHS = ['splitAt', 'trimAt'] as const;

const NOTICES_KEYS = ['place', 'timing', 'banner', ...NOTICE_LENGTHS, 'node'] as const;

const NOTICE_SHOW_KEYS = ['place', 'timing'] as const;

const NOTICE_PLACE_NUMBERS = ['gap', 'insetX', 'insetY', 'max'] as const;

const NOTICE_PLACE_KEYS = ['anchor', 'stack', ...NOTICE_PLACE_NUMBERS] as const;

const NOTICE_TIMING_NUMBERS = ['stay', 'enter', 'exit', 'slide'] as const;

export {
  NOTICES_KEYS, NOTICES_PATH, NOTICE_ANCHORS, NOTICE_LENGTHS, NOTICE_PLACE_KEYS, NOTICE_PLACE_NUMBERS, NOTICE_SHOW_KEYS,
  NOTICE_STACKS, NOTICE_TIMING_NUMBERS,
};
