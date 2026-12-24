/* @layer renderer-components @kind component */
import { OutlineRowMenu } from './OutlineRowMenu';
import type { OutlineMenuHostProps } from './OutlineMenuHost.type';

const OutlineMenuHost = (props: OutlineMenuHostProps) => {
  const { doc, menuId, anchor, marks, actions, onClose } = props;
  if (!menuId) return null;

  return <OutlineRowMenu doc={doc} id={menuId} anchorRef={{ current: anchor }} marks={marks} actions={actions} onClose={onClose} />;
};

export { OutlineMenuHost };
