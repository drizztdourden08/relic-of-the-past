/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { OPEN_FILTER } from '../ConversionTable.constants';
import type { ConversionFilter } from '../ConversionTable.type';

const useOpenGroups = (filter: ConversionFilter) => {
  const [toggled, setToggled] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => { setToggled(new Set()); }, [filter]);

  const toggle = useCallback((key: string) => {
    setToggled((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }, []);
  const isOpen = useCallback((key: string) => (filter === OPEN_FILTER) !== toggled.has(key), [filter, toggled]);

  return { isOpen, toggle };
};

export { useOpenGroups };
