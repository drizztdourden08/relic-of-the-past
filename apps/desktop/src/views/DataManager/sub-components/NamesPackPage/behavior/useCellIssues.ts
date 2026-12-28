/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { NamePack } from '@rotp/languages';
import type { CellIssue, PackCell, PackCellDrafts } from '../pack-cells.type';
import { cellIdOf } from './cell-id-of';
import { packCellsOf } from './pack-cells-of';
import { useCellName } from './useCellName';

const useCellIssues = (pack: NamePack, drafts: PackCellDrafts, reasonOf: (cell: PackCell) => string | null): CellIssue[] => {
  const t = useT();
  const nameOf = useCellName(pack);

  return useMemo(() => packCellsOf(pack, drafts).flatMap((cell) => {
    const reason = reasonOf(cell);
    if (reason === null) return [];
    const id = cellIdOf(cell);
    const text = t('language-names:blocked', { name: nameOf(cell), reason });
    return { id, key: cell.key, typed: cell.text, waiting: id in drafts, text };
  }), [t, nameOf, pack, drafts, reasonOf]);
};

export { useCellIssues };
