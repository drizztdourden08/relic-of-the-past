/* @layer bridge-wasm @kind logic */
import type { DungeonSave } from './dungeon-notices.type';

const settledDungeonState: { save: DungeonSave | null } = { save: null };

export { settledDungeonState };
