/* @layer renderer-components @kind hook */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { compile, compileTextSearch } from '@drizztdourden08/tessera/data';
import type { FilterClause } from '@drizztdourden08/tessera/data';
import { gbaDifferenceRows } from './gba-difference-rows';
import { gbaSchema } from '../gba-settings.constants';

const useGbaDifferenceFilter = () => {
  const t = useT();
  const differences = useMemo(() => gbaDifferenceRows(t), [t]);
  const schema = useMemo(() => gbaSchema(t, differences), [t, differences]);
  const [clauses, setClauses] = useState<readonly FilterClause[]>([]);
  const [search, setSearch] = useState('');

  const rows = useMemo(() => {
    const matched = differences.filter(compile(clauses, schema));
    const test = compileTextSearch(search);
    return test ? matched.filter(test) : matched;
  }, [clauses, search, schema, differences]);

  return { schema, clauses, setClauses, search, setSearch, rows };
};

export { useGbaDifferenceFilter };
