/* @layer tooling-scripts @kind logic */
import { readFileSync } from 'node:fs';
import { EN_RANDOMIZER_MESSAGES } from './apworld.constants.mjs';

const readExportMessages = () =>
  Object.assign({}, ...EN_RANDOMIZER_MESSAGES.map((file) => JSON.parse(readFileSync(file, 'utf8'))));

export { readExportMessages };
