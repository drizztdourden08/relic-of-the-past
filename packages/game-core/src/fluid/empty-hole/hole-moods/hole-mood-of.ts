/* @layer bridge-wasm @kind logic */
import { CAVE, FIRST_CAVE, MOOD_OF_ROOM, STONE } from './hole-moods.constants';
import type { HoleMood } from './hole-moods.type';

const holeMoodOf = (room: number): HoleMood => MOOD_OF_ROOM.get(room) ?? (room >= FIRST_CAVE ? CAVE : STONE);

export { holeMoodOf };
