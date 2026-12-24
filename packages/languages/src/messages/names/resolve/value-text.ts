/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import { applyCasing } from './apply-casing';
import { BREAK_CODE, readTextSpelling } from './text-spelling';
import type { TextShape } from './value-text.type';

const formText = (value: NameValue, form: FormId, rules: GrammarRules): string => (
  value.forms?.[form] ?? rules.derive(value, form) ?? value.base
);

const valueText = (value: NameValue, shape: TextShape, rules: GrammarRules): string => {
  const form = shape.form ?? BASE_FORM;
  const spelling = value.forms?.[form] === undefined ? readTextSpelling(form) : null;
  const text = applyCasing(formText(value, spelling?.form ?? form, rules), shape.casing);
  const breakId = spelling?.breakId ?? null;
  return breakId === null ? text : `${BREAK_CODE[breakId]}${text}`;
};

export { valueText };
