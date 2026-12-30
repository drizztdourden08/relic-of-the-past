/* @layer shared-hud @kind logic */
import { shownPages } from '../pages';
import type { GroundInput } from '../moment.type';

const isMapPage = ({ menu: { mapPresses = [] }, state: { path } }: GroundInput): boolean => mapPresses.some(({ act }) => (
  act.do === 'page' && path.includes(act.to)
));

const pageNumbers = (input: GroundInput): Record<string, number> => {
  const { menu, state, data } = input;
  const tabs = shownPages(menu.pages, data.numbers).filter(({ tab }) => tab !== false);
  return {
    page_index: Math.max(0, tabs.findIndex(({ id }) => id === state.path[0])),
    page_count: tabs.length,
    page_is_map: isMapPage(input) ? 1 : 0,
    page_step: state.pageStep ?? 1,
    turned: state.turned ?? 0,
  };
};

export { pageNumbers };
