/* @layer renderer-components @kind types */
import type { HudLayoutEditorState } from '../HudLayoutEditor.type';

type StageMessagesProps = Pick<
  HudLayoutEditorState, 'hiddenPart' | 'jump' | 'layout' | 'preview' | 'shownParts' | 'trouble'
>;

export type { StageMessagesProps };
