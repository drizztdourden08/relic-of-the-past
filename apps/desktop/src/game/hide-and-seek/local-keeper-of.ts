/* @layer bridge-wasm @kind logic */
import { createKeeper } from './create-keeper';
import { createNames } from './create-names';
import { createTableKeeper } from './create-table-keeper';
import type { HideLink } from './hide-link.type';
import type { MakeKeeper } from './keeper.type';

const localKeeperOf = (link: HideLink, me: string): MakeKeeper => (events) => (
  createKeeper({ link, me, events, names: createNames(), judge: null, tablesOf: (tellTable) => createTableKeeper(me, tellTable) })
);

export { localKeeperOf };
