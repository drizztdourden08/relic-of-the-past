/* @layer renderer-components @kind logic */
import { PANEL_BODY } from './centre-in-list.constants';

const scrolls = (element: HTMLElement): boolean =>
  element.scrollHeight - element.clientHeight > 1 && ['auto', 'scroll'].includes(getComputedStyle(element).overflowY);

const panelScroller = (list: HTMLElement): HTMLElement | null => {
  for (let node: HTMLElement | null = list; node; node = node.parentElement) {
    if (scrolls(node)) return node;
    if (node.matches(PANEL_BODY)) return null;
  }
  return null;
};

const centreInList = (list: HTMLElement | null, row: HTMLElement | undefined): void => {
  const scroller = list && panelScroller(list);
  if (!scroller || !row) return;
  const box = scroller.getBoundingClientRect();
  const rowBox = row.getBoundingClientRect();
  scroller.scrollTop += rowBox.top - box.top - (box.height - rowBox.height) / 2;
};

export { centreInList };
