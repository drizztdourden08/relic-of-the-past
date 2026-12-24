/* @layer renderer-components @kind logic */
const centreInList = (list: HTMLElement | null, row: HTMLElement | undefined): void => {
  if (!list || !row) return;
  const listBox = list.getBoundingClientRect();
  const rowBox = row.getBoundingClientRect();
  list.scrollTop += rowBox.top - listBox.top - (listBox.height - rowBox.height) / 2;
};

export { centreInList };
