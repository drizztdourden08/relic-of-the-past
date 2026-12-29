/* @layer shared-hud @kind logic */
import { ADDRESS_MARK } from './moment.constants';
import { focusableNodes } from './focusable-nodes';
import { locate } from './locate';
import { rootsOf } from './roots-of';
import type { MenuMoment } from '../moment.type';

const sameEntry = (moment: MenuMoment): string[] => {
  const { located } = moment;
  if (!located?.address || !located.entry) return [];
  const { address, entry, list } = located;
  const [, ...keys] = address.split(ADDRESS_MARK);
  return rootsOf(moment)
    .flatMap(({ root }) => [...focusableNodes(root).keys()])
    .map((id) => [id, ...keys].join(ADDRESS_MARK))
    .filter((other) => {
      const found = other === address ? null : locate(other, moment);
      return found?.list === list && found.entry?.id === entry.id;
    });
};

export { sameEntry };
