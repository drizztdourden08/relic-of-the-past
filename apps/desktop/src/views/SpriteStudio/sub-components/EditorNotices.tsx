/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { BxelNotice } from './BxelNotice';
import type { EditorNoticesProps } from './EditorNotices.type';

const EditorNotices = ({ editor, packId, bxel }: EditorNoticesProps) => {
  const { target, png } = editor;
  const follow = bxel?.follow;
  const followed = follow?.packId === packId && follow.targetId === target.id ? follow : null;

  return (
    <>
      {png.notice && <Text variant="caption" tone="muted">{png.notice}</Text>}
      {bxel && followed && <BxelNotice target={target} follow={followed} bxel={bxel} />}
    </>
  );
};

export { EditorNotices };
