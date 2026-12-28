/* @layer renderer-components @kind types */
import type { SpritePickerProps } from '@app/compounds/SpritePicker/SpritePicker.type';

type PictureLibrary = Pick<SpritePickerProps, 'categories' | 'categoryLabels' | 'spriteUrl' | 'sprites'>;

export type { PictureLibrary };
