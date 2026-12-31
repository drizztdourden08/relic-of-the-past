/* @layer renderer-components @kind logic */
import { getItem } from '@rotp/game-data';
import type { ItemId, ToldKind } from '@rotp/game-data';
import { itemName } from '@app/game/record-text';
import { textOf } from '@app/shell/text-bridge';
import { KIND_TEXT } from './display-item.constants';
import type { DisplayItem } from './display-item.type';

const shownName = (shownId: ItemId | undefined, kind: ToldKind | undefined): string | undefined => {
  if (shownId !== undefined) return itemName(getItem(shownId));
  return kind === undefined ? undefined : textOf(KIND_TEXT[kind]);
};

const displayItemOf = (item: ItemId | undefined, foreignItem: string | undefined, kind?: ToldKind): DisplayItem => {
  const shownId = foreignItem === undefined ? item : undefined;
  return { shownId, name: foreignItem ?? shownName(shownId, kind) };
};

export { displayItemOf };
