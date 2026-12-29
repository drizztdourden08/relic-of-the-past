/* @layer shared-hud @kind logic */
import { shownPages } from '../pages';
import type { GroundInput } from '../moment.type';

const pageNumbers = ({ menu, state, data }: GroundInput): Record<string, number> => {
  const tabs = shownPages(menu.pages, data.numbers).filter(({ tab }) => tab !== false);
  return {
    page_index: Math.max(0, tabs.findIndex(({ id }) => id === state.path[0])),
    page_count: tabs.length,
    page_step: state.pageStep ?? 1,
    turned: state.turned ?? 0,
  };
};

export { pageNumbers };
