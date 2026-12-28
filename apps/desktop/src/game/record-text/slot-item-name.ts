/* @layer renderer-app @kind logic */
import { activeNameFor } from './active-name-for';
import { catalogueText } from './catalogue-text';
import { notedNameOf } from './noted-name-of';

const sharedName = (ids: readonly string[]): string | undefined => {
  const names = new Set(ids.map((id) => activeNameFor('item', id)));
  const [name] = names;
  return names.size === 1 ? name : undefined;
};

const slotItemName = (ids: readonly string[], label: string): string => {
  const named = ids.find((id) => notedNameOf(catalogueText('item', id) ?? '').head === label);
  return (named === undefined ? undefined : activeNameFor('item', named)) ?? sharedName(ids) ?? label;
};

export { slotItemName };
