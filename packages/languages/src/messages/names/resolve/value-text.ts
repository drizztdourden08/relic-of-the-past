/* @layer shared-game @kind logic */
import type { RefCasing } from '../../types';
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import { applyCasing } from './apply-casing';

type TextShape = { form?: FormId; casing?: RefCasing };

const valueText = (value: NameValue, shape: TextShape, rules: GrammarRules): string => {
  const form = shape.form ?? BASE_FORM;
  const text = value.forms?.[form] ?? rules.derive(value, form) ?? value.base;
  return applyCasing(text, shape.casing);
};

export { valueText };
export type { TextShape };
