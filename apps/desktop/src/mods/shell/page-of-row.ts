/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactElement } from 'react';
import { ModFrame } from '@app/views/ModFrame';
import type { PageRow } from './page-row.type';

const drawn = new WeakMap<PageRow, () => ReactElement>();

const pageOfRow = (row: PageRow): (() => ReactElement) => {
  const known = drawn.get(row);
  if (known !== undefined) return known;
  const { mod, page } = row;
  const draw = (): ReactElement => createElement(ModFrame, { mod, page });
  drawn.set(row, draw);
  return draw;
};

export { pageOfRow };
