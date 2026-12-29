/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { ScreenId, ScreenRecord } from '@rotp/game-data';

const known: { screens: ReadonlyMap<ScreenId, ScreenRecord> | null } = { screens: null };

const screenOf = (id: ScreenId): ScreenRecord | undefined => {
  known.screens ??= new Map(all('screen').map((screen) => [screen.id, screen]));
  return known.screens.get(id);
};

export { screenOf };
