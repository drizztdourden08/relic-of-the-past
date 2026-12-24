/* @layer shared-game @kind logic */
import { CYRILLIC_TWINS } from '../cyrillic-twins.constants';

const twinOf = (char: string): string => CYRILLIC_TWINS.get(char) ?? char;

export { twinOf };
