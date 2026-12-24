/* @layer renderer-app @kind logic */
import type { ItemKey } from '@rotp/randomizer';
import { itemKeyText } from '@app/game/record-text';

const rotpItemLabelOf = (item: string): string => itemKeyText(item as ItemKey);

export { rotpItemLabelOf };
