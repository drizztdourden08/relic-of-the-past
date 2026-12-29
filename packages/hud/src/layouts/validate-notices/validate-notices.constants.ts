/* @layer shared-hud @kind constants */
import { HUD_NOTICE_TEXTS } from '../../data/variables';
import { HUD_NOTICE_ANCHORS, HUD_NOTICE_STACKS, choiceValues } from '../../schema';
import type { HudNoticeAnchor, HudNoticeStack } from '../../types/hud-notices';

const NOTICE_TEXTS: readonly string[] = HUD_NOTICE_TEXTS.map(({ name }) => name);

const NOTICE_ANCHORS: readonly HudNoticeAnchor[] = choiceValues(HUD_NOTICE_ANCHORS);

const NOTICE_STACKS: readonly HudNoticeStack[] = choiceValues(HUD_NOTICE_STACKS);

const NOTICES_PATH = 'layout.notices';

const NOTICE_LENGTHS = ['splitAt', 'trimAt'] as const;

const NOTICES_KEYS = ['place', 'timing', 'banner', ...NOTICE_LENGTHS, 'node'] as const;

const NOTICE_SHOW_KEYS = ['place', 'timing'] as const;

const NOTICE_PLACE_NUMBERS = ['gap', 'max'] as const;

const NOTICE_INSETS = ['insetX', 'insetY'] as const;

const NOTICE_PLACE_KEYS = ['anchor', 'stack', ...NOTICE_PLACE_NUMBERS, ...NOTICE_INSETS] as const;

const NOTICE_TIMING_NUMBERS = ['stay', 'enter', 'exit', 'slide'] as const;

export {
  NOTICES_KEYS, NOTICES_PATH, NOTICE_ANCHORS, NOTICE_INSETS, NOTICE_LENGTHS, NOTICE_PLACE_KEYS, NOTICE_PLACE_NUMBERS, NOTICE_SHOW_KEYS,
  NOTICE_STACKS, NOTICE_TEXTS, NOTICE_TIMING_NUMBERS,
};
