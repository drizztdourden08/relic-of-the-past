/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { MENU_FORM } from '@rotp/languages';
import type { PackMenuCellProps } from '../PackTable.type';
import { PackTextCell } from './PackTextCell';

const PackMenuCell = ({ row, menu, language, cells, readOnly }: PackMenuCellProps) => {
  const t = useT();
  const { key, label } = row;
  const { draftOf, issueOf, write } = cells;
  const place = { key, language: language.key, form: MENU_FORM } as const;
  const commit = useCallback((text: string) => {
    write({ key, language: language.key, form: MENU_FORM, text: text.toUpperCase() });
  }, [write, key, language]);

  return (
    <PackTextCell
      value={draftOf(place) ?? menu}
      label={t('language-names:page.cell-menu', { name: label, language: language.label })}
      placeholder={t('language-names:page.menu-empty')}
      issue={issueOf(place)}
      disabled={readOnly}
      onCommit={commit}
    />
  );
};

export { PackMenuCell };
