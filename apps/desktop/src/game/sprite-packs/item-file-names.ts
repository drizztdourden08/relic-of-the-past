/* @layer bridge-wasm @kind logic */
import { cartridgeItemFileOf } from '@rotp/game-data';

const itemFileNames = (files: readonly string[]): string[] =>
  files.flatMap((file) => [file, cartridgeItemFileOf(file)]).flatMap((file) => (file === null ? [] : [`${file}.png`]));

export { itemFileNames };
