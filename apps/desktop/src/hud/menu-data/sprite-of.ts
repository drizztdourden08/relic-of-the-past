/* @layer renderer-hud @kind logic */
import { getItem, spriteFilename } from '@rotp/game-data';

const spriteOf = (recordId: string): string => spriteFilename(getItem(recordId).spriteId) ?? '';

export { spriteOf };
