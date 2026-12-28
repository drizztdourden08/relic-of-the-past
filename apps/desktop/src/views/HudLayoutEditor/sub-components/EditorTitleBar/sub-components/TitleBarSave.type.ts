/* @layer renderer-components @kind types */
import type { EditorTitleBarProps } from '../EditorTitleBar.type';

interface TitleBarSaveProps extends Pick<EditorTitleBarProps, 'dirty' | 'busy' | 'onSave' | 'onSaveAs'> {
  builtIn: boolean;
  invalid: boolean;
}

export type { TitleBarSaveProps };
