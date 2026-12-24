/* @layer renderer-components @kind logic */
import { partNameOfKey } from '../layout-roots';
import { partUseAt } from './part-use-at';
import type { PartWanted } from './part-view.type';

const leadsTo = ({ layout, name, path }: PartWanted): boolean => {
  const names = path.map((place) => partUseAt(layout, place)?.element.name ?? '');
  return names.at(-1) === name
    && path.every(({ rootKey }, at) => partNameOfKey(rootKey) === (at === 0 ? null : names[at - 1]));
};

export { leadsTo };
