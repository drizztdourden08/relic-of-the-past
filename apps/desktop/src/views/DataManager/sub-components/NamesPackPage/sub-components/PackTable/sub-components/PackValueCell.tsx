/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { PackValueCellProps } from '../PackTable.type';
import { PackMenuCell } from './PackMenuCell';
import { PackTextCell } from './PackTextCell';

const PackValueCell = ({ row, language, original, cells, readOnly }: PackValueCellProps) => {
  const t = useT();
  const { key, label, values, menus } = row;
  const { draftOf, issueOf, write } = cells;
  const place = { key, language: language.key };
  const menu = menus?.[language.key] ?? '';
  const commit = useCallback((text: string) => write({ key, language: language.key, text }), [write, key, language]);
  const emptyText = menu === '' ? original : t('language-names:page.menu-only', { name: original });

  return (
    <Box className="pack-table__value">
      <PackTextCell
        value={draftOf(place) ?? values[language.key] ?? ''}
        label={t('language-names:page.cell', { name: label, language: language.label })}
        placeholder={original === '' ? t('language-names:page.cell-empty') : emptyText}
        issue={issueOf(place)}
        disabled={readOnly}
        onCommit={commit}
      />
      {menus === null || (readOnly && menu === '') ? null : (
        <PackMenuCell row={row} menu={menu} language={language} cells={cells} readOnly={readOnly} />
      )}
    </Box>
  );
};

export { PackValueCell };
