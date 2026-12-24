/* @layer renderer-lib @kind logic */
import { EMPTY_CHOICE } from './empty-choice.constants';

const fromChoice = (choice: string): string => (choice === EMPTY_CHOICE ? '' : choice);

export { fromChoice };
