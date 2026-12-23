/* @layer renderer-hud @kind logic */
import { columnsOf } from './columns-of';

const textColumns = (text: string): number =>
  [...text.toUpperCase()].reduce((total, char) => total + columnsOf(char), 0);

export { textColumns };
