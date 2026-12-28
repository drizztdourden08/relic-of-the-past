/* @layer renderer-components @kind component */
import { HUD_LISTS } from '@rotp/hud';
import { bagsOf, isBag } from '@app/hud-layout-editing/field-values';
import { EntriesControl } from './EntriesControl';
import type { FieldBag } from '@app/hud-layout-editing/field-values';
import type { FieldControlProps } from '../SchemaFields.type';

const eachOnce = (lists: readonly FieldBag[]): FieldBag[] => {
  const last = lists.at(-1);
  const before = lists.slice(0, -1);
  if (!last || !before.some(({ from }) => from === last.from)) return [...lists];
  const free = HUD_LISTS.find(({ value }) => !before.some(({ from }) => from === value));
  return free ? [...before, { ...last, from: free.value }] : before;
};

const ListsControl = (props: FieldControlProps) => {
  const { value, onChange } = props;
  const lists = isBag(value) ? [value] : bagsOf(value);

  const change = (next: unknown): void => {
    const entries = bagsOf(next);
    const kept = entries.length > lists.length ? eachOnce(entries) : entries;
    onChange(kept.length === 1 ? kept[0] : kept);
  };

  return <EntriesControl {...props} value={lists} onChange={change} />;
};

export { ListsControl };
