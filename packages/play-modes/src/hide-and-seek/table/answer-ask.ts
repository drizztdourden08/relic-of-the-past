/* @layer package @kind logic */
import { ASK_HANDLERS } from './ask-handlers.constants';
import type { HideTable, TableAsk } from './hide-table.type';

const answerAsk = (table: HideTable, ask: TableAsk): HideTable => ASK_HANDLERS[ask.want](table, ask);

export { answerAsk };
