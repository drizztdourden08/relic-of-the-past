/* @layer renderer-lib @kind logic */
import { all } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';

const dungeonNameOf = (name: string): string => {
  const record = all('dungeon').find((dungeon) => dungeon.name === name);
  return record === undefined ? name : placeName(record);
};

export { dungeonNameOf };
