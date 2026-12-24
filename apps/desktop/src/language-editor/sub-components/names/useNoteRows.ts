/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { NameListRow } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import type { NamesView } from './names-pane.type';

const useNoteRows = ({ list, pack }: Pick<NamesView, 'list' | 'pack'>): NameListRow[] => {
  const t = useT();
  const { rows } = list;
  const { packed } = pack;

  return useMemo(() => (packed.size === 0 ? rows : rows.map((row) => {
    const from = packed.get(row.key);
    return from ? { ...row, note: t('language-names:pack.row', from) } : row;
  })), [rows, packed, t]);
};

export { useNoteRows };
