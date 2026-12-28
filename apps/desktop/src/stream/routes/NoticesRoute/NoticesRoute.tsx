/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { NoticeList } from '../../parts/NoticeList';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import { NOTICE_ROOM, NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { useTimedNotices } from './behavior/useTimedNotices';

const NoticesRoute = ({ options }: RoutePageProps) => {
  const shown = useStreamStore((s) => s.slices.notices?.shown) ?? NO_NOTICES;
  const most = Number(options.max);
  const notices = useTimedNotices(shown, Number(options.seconds), most);
  const least = useMemo(() => ({ width: NOTICE_ROOM.width, height: most * NOTICE_ROOM.row }), [most]);

  return (
    <WholePage least={least}>
      <Box className="stream-list check-toasts">
        <NoticeList notices={notices} />
      </Box>
    </WholePage>
  );
};

export { NoticesRoute };
