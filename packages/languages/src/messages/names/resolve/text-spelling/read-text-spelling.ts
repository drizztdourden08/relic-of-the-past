/* @layer shared-game @kind logic */
import type { FormId } from '../../../variables/types';
import { TEXT_SPELLING } from './text-spelling.constants';
import type { BreakRow, TextSpelling } from './text-spelling.type';

const readTextSpelling = (id: FormId): TextSpelling | null => {
  const [, number, row, form] = TEXT_SPELLING.exec(id) ?? [];
  if (number === undefined || form === undefined) return null;
  return { number: Number(number), form, row: row === undefined ? null : (Number(row) as BreakRow) };
};

export { readTextSpelling };
