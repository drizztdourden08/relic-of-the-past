/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { NoticeList } from '../../parts/NoticeList';
import { useStreamStore } from '../../store/useStreamStore';
import { ITEM_NOTICE_KIND, NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';

const ItemsRoute = ({ options }: RoutePageProps) => {
  const shown = useStreamStore((s) => s.slices.notices?.shown) ?? NO_NOTICES;
  const rows = Number(options.rows);
  const items = useMemo(() => shown.filter(({ kind }) => kind === ITEM_NOTICE_KIND).slice(-rows), [shown, rows]);

  return (
    <Box className="stream-list check-toasts">
      <NoticeList notices={items} />
    </Box>
  );
};

export { ItemsRoute };
