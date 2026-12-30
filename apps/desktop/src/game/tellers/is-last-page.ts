/* @layer bridge-wasm @kind logic */
import { ROWS_PER_PAGE } from './tellers.constants';
import type { TellerVisit } from './tellers.type';

const isLastPage = ({ entries, page }: TellerVisit): boolean => (page + 1) * ROWS_PER_PAGE >= entries.length;

export { isLastPage };
