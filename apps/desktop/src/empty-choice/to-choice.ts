/* @layer renderer-lib @kind logic */
import { EMPTY_CHOICE } from './empty-choice.constants';

const toChoice = (value: string | null | undefined): string => value || EMPTY_CHOICE;

export { toChoice };
