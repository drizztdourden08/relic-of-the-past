/* @layer shared-game-data @kind logic */
import type { WorldMapKey } from './maps.type';

const worldMapKeyOf = (screen: number): WorldMapKey => {
  if (screen >= 0x80) return 'special';
  return screen >= 0x40 ? 'dark' : 'light';
};

export { worldMapKeyOf };
