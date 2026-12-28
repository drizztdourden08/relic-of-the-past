/* @layer renderer-lib @kind logic */
import { buildItemCells } from '@rotp/game-data';
import { useGameUIStore } from '@app/stores/game-ui-store';

const memo: { items: readonly number[]; bottles: readonly number[]; shared: number; owned: readonly boolean[] } = {
  items: [],
  bottles: [],
  shared: 0,
  owned: [],
};

const sameNumbers = (a: readonly number[], b: readonly number[]): boolean =>
  a.length === b.length && a.every((value, i) => value === b[i]);

const ownedHudItems = (): readonly boolean[] => {
  const { items, bottles, shared } = useGameUIStore.getState().inventory;
  if (shared === memo.shared && sameNumbers(items, memo.items) && sameNumbers(bottles, memo.bottles)) return memo.owned;
  memo.items = [...items];
  memo.bottles = [...bottles];
  memo.shared = shared;
  memo.owned = buildItemCells(items, bottles, shared).map(cell => cell.owned);
  return memo.owned;
};

export { ownedHudItems };
