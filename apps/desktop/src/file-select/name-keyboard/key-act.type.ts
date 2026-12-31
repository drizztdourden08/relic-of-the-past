/* @layer renderer-hud @kind types */
import type { FilesView } from '../file-select.type';
import type { KeyboardState } from './name-keyboard.type';

type KeyAct = (view: FilesView, keyboard: KeyboardState) => KeyboardState;

export type { KeyAct };
