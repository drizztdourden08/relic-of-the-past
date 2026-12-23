/* @layer shared-storage @kind logic */
import { BASE_FORM, valueText } from '../../messages/names';
import type { FormCheck } from './from-patch.type';

const changesForm = (text: string, { form, current, value, rules }: FormCheck): boolean => {
  if (text === valueText(current, { form }, rules)) return false;
  return form === BASE_FORM || text !== valueText(value, { form }, rules);
};

export { changesForm };
