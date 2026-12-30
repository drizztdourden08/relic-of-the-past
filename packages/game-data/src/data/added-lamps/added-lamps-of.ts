/* @layer shared-game-data @kind logic */
import { ADDED_LAMP_FILES } from './added-lamps.constants';
import type { AddedLamp } from './added-lamps.type';
import { readAddedLamp } from './read-added-lamp';

const addedLampsOf = (room: number): AddedLamp[] => {
  const file = Object.values(ADDED_LAMP_FILES)[0];
  return (file?.rooms[room] ?? []).flatMap((row) => readAddedLamp(file?.drawings ?? [], row));
};

export { addedLampsOf };
