/* @layer shared-game @kind logic */
import { sheetCells } from '../sheet-cells';
import type { SpriteTargetRecord } from '../types';
import type { PersonTargetSpec } from './person-target.type';

const personTarget = ({ sheets, ...person }: PersonTargetSpec): SpriteTargetRecord => ({
  ...person,
  cells: sheets.flatMap(({ sheet, palette, ...chars }) => sheetCells(sheet, palette, chars)),
});

export { personTarget };
