/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { NoticePage } from '../../parts/NoticePage';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';

const ItemsRoute = ({ options }: RoutePageProps) => {
  const items = useStreamStore((s) => s.slices.notices?.items) ?? NO_NOTICES;
  const rows = Number(options.rows);
  const last = useMemo(() => items.slice(-rows), [items, rows]);

  return <NoticePage notices={last} rows={rows} />;
};

export { ItemsRoute };
