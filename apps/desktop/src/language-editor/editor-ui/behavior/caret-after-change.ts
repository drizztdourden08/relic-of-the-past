/* @layer renderer-components @kind logic */
import { TextSelection } from '@tiptap/pm/state';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import type { Selection } from '@tiptap/pm/state';

const caretAfterChange = (before: ProseMirrorNode, after: ProseMirrorNode): Selection => {
  const from = before.content.findDiffStart(after.content) ?? 0;
  const end = before.content.findDiffEnd(after.content)?.b ?? from;
  const at = Math.min(Math.max(from, end), after.content.size);
  return TextSelection.near(after.resolve(at), -1);
};

export { caretAfterChange };
