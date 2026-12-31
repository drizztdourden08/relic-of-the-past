/* @layer renderer-hud @kind logic */
import type { FilesPointerInput } from '../FileSelectView.type';
import { actOnLine } from './act-on-line';

const fingerOnLine = (input: FilesPointerInput, id: string | null): void => {
  const effect = id === null ? null : input.effectAt(id);
  actOnLine(input, id, (effect !== null && effect.do !== 'file-line') || id === input.focus);
};

export { fingerOnLine };
