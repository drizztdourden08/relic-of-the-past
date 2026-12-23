/* @layer renderer-components @kind hook */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { buildSchema, compile, compileTextSearch } from '@drizztdourden08/tessera/data';
import type { FilterClause } from '@drizztdourden08/tessera/data';
import { checkRefusals } from '../../../behavior/check-refusals';
import { useCompletedChecks } from '../../../behavior/useCompletedChecks';
import { checksSchemaConfig } from '../ChecksTab.constants';
import { checkRows } from './check-rows';

/** The check rows of the draft, the table's schema, and the rows the filter and the search leave. */
const useCheckRows = (block: Uint8Array) => {
  const t = useT();
  const completed = useCompletedChecks(block);
  const all = useMemo(() => checkRows(completed, checkRefusals(block)), [block, completed]);
  const schema = useMemo(() => buildSchema(all, checksSchemaConfig(t)), [all, t]);
  const [clauses, setClauses] = useState<readonly FilterClause[]>([]);
  const [search, setSearch] = useState('');

  const rows = useMemo(() => {
    const matched = all.filter(compile(clauses, schema));
    const test = compileTextSearch(search);
    return test ? matched.filter(test) : matched;
  }, [all, clauses, search, schema]);

  return { schema, clauses, setClauses, search, setSearch, rows };
};

export { useCheckRows };
