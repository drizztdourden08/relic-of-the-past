/* @layer bridge-wasm @kind logic */
import type { GameFieldSpec, SaveField } from './save-field.type';

const gameField = (spec: GameFieldSpec): SaveField => ({ kind: 'u8', owner: 'game', ...spec });

export { gameField };
