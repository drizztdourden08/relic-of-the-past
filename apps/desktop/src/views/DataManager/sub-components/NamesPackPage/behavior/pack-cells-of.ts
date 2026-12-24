/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { PackCell, PackCellDrafts } from '../pack-cells.type';
import { cellIdOf } from './cell-id-of';
import { valueCellsOf } from './value-cells-of';

const packCellsOf = ({ languages, declares, values }: NamePack, drafts: PackCellDrafts): PackCell[] => {
  const labels = declares.map(({ key, label }) => ({ key, language: LABEL_CELL, text: label }));
  const texts = languages.flatMap(({ key: language }) => (
    Object.entries(values[language] ?? {}).flatMap(([key, value]) => valueCellsOf(language, key, value))
  ));
  const stored = Object.fromEntries([...labels, ...texts].map((cell) => [cellIdOf(cell), cell]));
  return Object.values({ ...stored, ...drafts });
};

export { packCellsOf };
