/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const answerNewGame = (isKept: boolean): void => voidCall('WasmAnswerNewGame', { argTypes: ['number'], args: [isKept ? 1 : 0] });

export { answerNewGame };
