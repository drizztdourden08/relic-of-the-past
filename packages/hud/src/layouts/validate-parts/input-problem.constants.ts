/* @layer shared-hud @kind constants */
import { HUD_LISTS, HUD_PRESSES, choiceValues } from '../../schema';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import type { HudInputKind } from '../../types/hud-part';
import type { KindRule } from './input-problem.type';

const PRESSES: readonly string[] = choiceValues(HUD_PRESSES);
const LISTS: readonly string[] = choiceValues(HUD_LISTS);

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

export { KIND_RULES };
