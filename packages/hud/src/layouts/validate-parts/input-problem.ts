/* @layer shared-hud @kind logic */
import { HUD_LISTS, HUD_PRESSES, choiceValues } from '../../schema';
import { WHOLE_INPUT } from '../../engine/with-parts/with-parts.constants';
import { isRecord } from '../validate-box';
import type { HudInputKind } from '../../types/hud-part';
import type { GivenInput } from './validate-parts.type';

const PRESSES: readonly unknown[] = choiceValues(HUD_PRESSES);
const LISTS: readonly unknown[] = choiceValues(HUD_LISTS);

interface KindRule { fits: (value: unknown) => boolean; expected: string }

const isText = (value: unknown): value is string => typeof value === 'string';

const isTextOrRecord = (value: unknown): boolean => isText(value) || isRecord(value);

const KIND_RULES: Readonly<Record<HudInputKind, KindRule>> = {
  value: { fits: (value) => typeof value === 'number' || isRecord(value), expected: 'a number, or { expr }' },
  expression: { fits: isText, expected: 'an expression, written as text' },
  text: { fits: isTextOrRecord, expected: 'a text, or the words by language' },
  picture: { fits: isTextOrRecord, expected: 'a picture' },
  color: { fits: isText, expected: 'a colour such as #e8a33d, or $name from the palette' },
  press: { fits: (value) => PRESSES.includes(value), expected: `one of ${PRESSES.join(', ')}` },
  list: { fits: (value) => LISTS.includes(value), expected: `one of ${LISTS.join(', ')}` },
  setting: { fits: () => true, expected: 'a setting' },
};

const inputProblem = ({ kind, value, path, insidePart }: GivenInput): string | null => {
  const { fits, expected } = KIND_RULES[kind];
  if (value === null || value === undefined || fits(value)) return null;
  if (insidePart && isText(value) && WHOLE_INPUT.test(value)) return null;
  return `${path}: expected ${expected}`;
};

export { inputProblem };
