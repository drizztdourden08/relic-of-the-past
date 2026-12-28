/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { PlayAreaNotice } from '@app/views/CheckToasts/sub-components/PlayAreaNotice';
import '@app/views/CheckToasts/CheckToasts.css';
import { DO_NOTHING, TOAST_STAY_MS } from '../stream.constants';
import type { NoticeListProps } from '../stream.type';
import { NoticeContent } from './NoticeContent';

const NoticeList = ({ notices }: NoticeListProps) => {
  if (notices.length === 0) return null;

  return (
    <Box className="play-area-notices">
      {notices.map((notice) => (
        <PlayAreaNotice
          key={notice.id}
          duration={TOAST_STAY_MS}
          onDismiss={DO_NOTHING}
          item={{ id: notice.id, label: notice.text, content: <NoticeContent notice={notice} /> }}
        />
      ))}
    </Box>
  );
};

export { NoticeList };
