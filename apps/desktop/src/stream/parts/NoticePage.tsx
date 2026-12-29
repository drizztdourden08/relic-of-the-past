/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { NOTICE_ROOM } from '../stream.constants';
import type { NoticePageProps } from '../stream.type';
import { NoticeList } from './NoticeList';
import { WholePage } from './WholePage';

const NoticePage = ({ notices, rows }: NoticePageProps) => {
  const least = useMemo(() => ({ width: NOTICE_ROOM.width, height: rows * NOTICE_ROOM.row }), [rows]);

  return (
    <WholePage least={least}>
      <Box className="stream-list check-toasts">
        <NoticeList notices={notices} />
      </Box>
    </WholePage>
  );
};

export { NoticePage };
