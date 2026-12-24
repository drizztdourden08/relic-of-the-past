/* @layer renderer-components @kind logic */
import type { NameListRow } from '../../names.type';

const nameRowState = (row: NameListRow): 'error' | undefined => (row.state === 'problem' ? 'error' : undefined);

export { nameRowState };
