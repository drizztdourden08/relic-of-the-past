/* @layer renderer-app @kind logic */
import { CHECK_ARENAS, PLACE_ARENAS, SCREEN_ARENAS } from './arena-names.constants';
import { arenaText } from './arena-text';
import { seedArenasNow } from './seed-arenas-now';

const arenaNameOf = (id: string): string | undefined => {
  if (seedArenasNow.get() === undefined) return undefined;
  const named = CHECK_ARENAS[id] ?? PLACE_ARENAS[id] ?? SCREEN_ARENAS[id];
  return named && arenaText(named);
};

export { arenaNameOf };
