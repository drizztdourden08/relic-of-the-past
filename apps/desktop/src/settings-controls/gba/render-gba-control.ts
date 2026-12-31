/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { gbaEntryOfKey } from '@rotp/features';
import type { ControlContext } from '../settings-controls.type';
import { GbaOptionRow } from './GbaOptionRow';

const renderGbaControl = (key: string, ctx: ControlContext): ReactNode | null => {
  const entry = gbaEntryOfKey(key);
  const hasOwnRow = entry !== undefined && ('in' in entry.home || entry.control.kind !== 'switch' || entry.id === 'extraDungeon');
  return hasOwnRow ? createElement(GbaOptionRow, { entry, ...ctx }) : null;
};

export { renderGbaControl };
