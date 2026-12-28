/* @layer renderer-components @kind types */
import type { EditorPartProps } from '../behavior/editor-screen.type';
import type { StudioBxelHost } from '../SpriteStudio.type';

type EditorNoticesProps = EditorPartProps & { packId: string; bxel: StudioBxelHost | undefined };

export type { EditorNoticesProps };
