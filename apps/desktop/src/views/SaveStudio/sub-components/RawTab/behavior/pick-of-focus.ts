/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { RawPick } from '../RawTab.type';

const pickOfFocus = (focus: string | null): RawPick | null => {
  const field = focus === null ? null : fieldById(focus);
  return field === null ? null : { offset: field.offset, fieldId: field.id };
};

export { pickOfFocus };
