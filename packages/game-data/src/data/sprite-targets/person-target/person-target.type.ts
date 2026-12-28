/* @layer shared-game @kind types */
import type { SheetChars } from '../sheet-cells.type';
import type { SpriteTargetRecord } from '../types';

type PersonSheet = SheetChars & { sheet: number; palette: string };

type PersonTargetSpec = Omit<SpriteTargetRecord, 'cells' | 'item'> & { sheets: PersonSheet[] };

export type { PersonSheet, PersonTargetSpec };
