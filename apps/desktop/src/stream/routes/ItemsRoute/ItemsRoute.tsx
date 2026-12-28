/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { NoticeList } from '../../parts/NoticeList';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import { NOTICE_ROOM, NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';

const ItemsRoute = ({ options }: RoutePageProps) => {
  const items = useStreamStore((s) => s.slices.notices?.items) ?? NO_NOTICES;
  const rows = Number(options.rows);
  const last = useMemo(() => items.slice(-rows), [items, rows]);
  const least = useMemo(() => ({ width: NOTICE_ROOM.width, height: rows * NOTICE_ROOM.row }), [rows]);

  return (
    <WholePage least={least}>
      <Box className="stream-list check-toasts">
        <NoticeList notices={last} />
      </Box>
    </WholePage>
  );
};

export { ItemsRoute };
