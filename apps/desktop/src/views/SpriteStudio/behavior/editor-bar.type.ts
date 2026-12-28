/* @layer renderer-components @kind types */
import type { PictureEditor } from './picture-editor.type';

type EditorBarParams = { editor: PictureEditor; onBack: () => void; onSeeInGame: () => void; onOpenInBxel?: () => void };

type FileButtonsProps = Pick<EditorBarParams, 'editor' | 'onOpenInBxel'>;

type FinishButtonsProps = Pick<EditorBarParams, 'editor' | 'onBack' | 'onSeeInGame'>;

export type { EditorBarParams, FileButtonsProps, FinishButtonsProps };
