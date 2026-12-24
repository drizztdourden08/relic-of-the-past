/* @layer shared-hud @kind logic */
import { HUD_LISTS, HUD_PRESSES, choiceValues } from '../../schema';
import { WHOLE_INPUT } from '../../engine/with-parts/with-parts.constants';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudInputKind } from '../../types/hud-part';
import type { HudIssue } from '../issue-texts';
import type { GivenInput } from './validate-parts.type';

const PRESSES: readonly string[] = choiceValues(HUD_PRESSES);
const LISTS: readonly string[] = choiceValues(HUD_LISTS);

interface KindRule { fits: (value: unknown) => boolean; expected: () => Message }

const isText = (value: unknown): value is string => typeof value === 'string';

const isTextOrRecord = (value: unknown): boolean => isText(value) || isRecord(value);

const KIND_RULES: Readonly<Record<HudInputKind, KindRule>> = {
  value: { fits: (value) => typeof value === 'number' || isRecord(value), expected: () => ISSUE.input('value') },
  expression: { fits: isText, expected: () => ISSUE.input('expression') },
  text: { fits: isTextOrRecord, expected: () => ISSUE.input('text') },
  picture: { fits: isTextOrRecord, expected: () => ISSUE.input('picture') },
  color: { fits: isText, expected: () => ISSUE.input('color') },
  press: { fits: (value) => isText(value) && PRESSES.includes(value), expected: () => ISSUE.oneOf(PRESSES) },
  list: { fits: (value) => isText(value) && LISTS.includes(value), expected: () => ISSUE.oneOf(LISTS) },
  element: { fits: (value) => isText(value) && value !== '', expected: () => ISSUE.input('element') },
  setting: { fits: () => true, expected: () => ISSUE.input('setting') },
};

const inputProblem = ({ kind, value, path, insidePart }: GivenInput): HudIssue | null => {
  const { fits, expected } = KIND_RULES[kind];
  if (value === null || value === undefined || fits(value)) return null;
  if (insidePart && isText(value) && WHOLE_INPUT.test(value)) return null;
  return { path, message: expected() };
};

export { inputProblem };
