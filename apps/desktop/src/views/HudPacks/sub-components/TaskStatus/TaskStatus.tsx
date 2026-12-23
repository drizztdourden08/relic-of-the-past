/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import type { TaskNotice } from '../../behavior/task-notice.type';

const TaskStatus = ({ notice }: { notice: TaskNotice | null }) => {
  const text = useText();
  return notice ? <Status tone={notice.tone}>{text(notice.text)}</Status> : null;
};

export { TaskStatus };
