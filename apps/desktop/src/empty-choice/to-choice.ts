/* @layer renderer-lib @kind logic */
import { EMPTY_CHOICE } from './empty-choice.constants';

const toChoice = (value: string | null | undefined): string => {
  const text = value ?? '';
  return text === '' ? EMPTY_CHOICE : text;
};

export { toChoice };
