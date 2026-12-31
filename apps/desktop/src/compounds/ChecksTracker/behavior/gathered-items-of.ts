/* @layer renderer-components @kind logic */
import type { RunContext } from '@rotp/game-data';
import type { GatheredChecks } from '../ChecksTracker.type';
import type { DisplayItem } from './display-item.type';
import { displayItemOf } from './display-item';

const countedNames = (names: readonly string[]): string =>
  [...new Set(names)].map((name) => {
    const count = names.filter((each) => each === name).length;
    return count === 1 ? name : `${name} x${count}`;
  }).join(', ');

const gatheredItemsOf = ({ gifts }: GatheredChecks, run: RunContext | undefined): DisplayItem => {
  const items = gifts.map(({ check, item }) => displayItemOf(item, run?.foreignItems?.get(check.id), run?.itemKinds?.get(check.id)));
  const names = items.flatMap(({ name }) => (name === undefined ? [] : [name]));
  return { shownId: items.find(({ shownId }) => shownId !== undefined)?.shownId, name: names.length === 0 ? undefined : countedNames(names) };
};

export { gatheredItemsOf };
