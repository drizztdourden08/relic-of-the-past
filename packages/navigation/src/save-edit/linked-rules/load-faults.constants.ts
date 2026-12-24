/* @layer bridge-wasm @kind constants */
import { flagsAtStep } from './flags-at-step';
import type { LoadFault } from './linked-rule.type';
import { DARK_WORLD_OFFSET, STORY_OFFSET } from './linked-rules.constants';
import {
  FLAGS_FIELD_ID, FLAGS_OFFSET, FOLLOWER_OFFSET, HOUSE_START, LAST_START, NEW_FILE_STEP, NO_FOLLOWER, OLD_MAN_START, RESCUED_STEP,
  START_FIELD_ID, START_OFFSET, STORY_FIELD_ID, UNCLE_MET, UNCLE_STEP, ZELDA_BROUGHT,
} from './story-state.constants';

const REPAIR_LABEL_KEY = 'save-studio-changes:change.repair';

const LOAD_FAULTS: readonly LoadFault[] = [
  {
    code: 'save-studio-story:warning.bed-again',
    fieldId: FLAGS_FIELD_ID,
    offset: FLAGS_OFFSET,
    holds: ({ uncleHome, step }) => uncleHome && step !== NEW_FILE_STEP,
    repair: ({ step, flags }) => [{ offset: FLAGS_OFFSET, after: flagsAtStep(step, flags) }],
  },
  {
    code: 'save-studio-story:warning.asleep-away',
    fieldId: START_FIELD_ID,
    offset: START_OFFSET,
    holds: ({ asleep, start, dark }) => asleep && (start !== HOUSE_START || dark !== 0),
    repair: ({ withOldMan }) => [
      { offset: START_OFFSET, after: HOUSE_START },
      { offset: DARK_WORLD_OFFSET, after: 0 },
      ...(withOldMan ? [{ offset: FOLLOWER_OFFSET, after: NO_FOLLOWER }] : []),
    ],
  },
  {
    code: 'save-studio-story:warning.uncle-gone',
    fieldId: STORY_FIELD_ID,
    offset: STORY_OFFSET,
    holds: ({ flags, step }) => (flags & UNCLE_MET) !== 0 && step === NEW_FILE_STEP,
    repair: () => [{ offset: STORY_OFFSET, after: UNCLE_STEP }],
  },
  {
    code: 'save-studio-story:warning.zelda-gone',
    fieldId: STORY_FIELD_ID,
    offset: STORY_OFFSET,
    holds: ({ flags, step, withZelda }) => (flags & ZELDA_BROUGHT) !== 0 && step < RESCUED_STEP && !withZelda,
    repair: () => [{ offset: STORY_OFFSET, after: RESCUED_STEP }],
  },
  {
    code: 'save-studio-story:warning.old-man-lost',
    fieldId: START_FIELD_ID,
    offset: START_OFFSET,
    holds: ({ withOldMan, start, asleep }) => withOldMan && start !== OLD_MAN_START && !asleep,
    repair: () => [{ offset: START_OFFSET, after: OLD_MAN_START }],
  },
  {
    code: 'save-studio-story:warning.no-such-start',
    fieldId: START_FIELD_ID,
    offset: START_OFFSET,
    holds: ({ start, step, withOldMan, asleep }) => start > LAST_START && step < RESCUED_STEP && !withOldMan && !asleep,
    repair: () => [{ offset: START_OFFSET, after: HOUSE_START }],
  },
];

const SERIOUS_CODES: ReadonlySet<string> = new Set(LOAD_FAULTS.map(({ code }) => code));

export { LOAD_FAULTS, REPAIR_LABEL_KEY, SERIOUS_CODES };
