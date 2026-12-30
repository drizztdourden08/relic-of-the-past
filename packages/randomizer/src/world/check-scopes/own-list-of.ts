/* @layer shared-game @kind logic */
import { fieldValueIs } from '../setting-pattern';
import { OWN_LIST } from './check-scopes.constants';
import type { BlockSetting } from '../setting-pattern';

const ownListOf = ({ common }: BlockSetting): ReadonlySet<string> => {
  const { [OWN_LIST]: ticked } = common;
  return new Set(ticked !== undefined && fieldValueIs.list(ticked) ? ticked : []);
};

export { ownListOf };
